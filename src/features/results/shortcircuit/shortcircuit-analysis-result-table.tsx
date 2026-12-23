/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { useCallback, useMemo } from 'react';
import { useIntl } from 'react-intl';
import { Box, useTheme } from '@mui/material';
import {
    type ColDef,
    DisplayedColumnsChangedEvent,
    GridReadyEvent,
    RowClassParams,
    RowDataUpdatedEvent,
} from 'ag-grid-community';
import { SCAFaultResult, SCAFeederResult, ShortCircuitAnalysisType } from './shortcircuit-analysis-result.type';
import { CustomAGGrid, DefaultCellRenderer } from '../../../components';
import { getRows, RunningStatus } from '../../../utils';
import { getNoRowsMessage } from '../utils';
import { AGGRID_LOCALES } from '../../../translations/not-intl/aggrid-locales';
import { useIntlResultStatusMessages } from '../hooks';

export type FilterEnumsType = Record<string, string[] | null>;

export type ShortcircuitColumnFilter = {
    column: string;
    [key: string]: unknown;
};

export interface ShortCircuitAnalysisResultTableProps {
    result: SCAFaultResult[] | undefined;
    columnDefs: ColDef[];
    analysisType: ShortCircuitAnalysisType;
    isFetching: boolean;
    onRowDataUpdated: (event: RowDataUpdatedEvent) => void;
    onDisplayedColumnsChanged: (event: DisplayedColumnsChangedEvent) => void;
    computationStatus: RunningStatus;
    hasColumnFilters: boolean;
    onGridReady: (params: GridReadyEvent) => void;
}

type ShortCircuitAnalysisAGGridResult =
    | ShortCircuitAnalysisResultsFaultHeader
    | ShortCircuitAnalysisResultsLimitViolation
    | ShortCircuitAnalysisResultsFeederResult;

interface ShortCircuitAnalysisResultsFaultHeader {
    faultId: string;
    elementId: string;
    voltageLevel: string;
    faultType: string;
    shortCircuitPower: number;
    current: number;
    limitType?: string | null;
    limitMin?: number | null;
    limitMax?: number | null;
    deltaCurrentIpMax?: number | null;
    deltaCurrentIpMin?: number | null;
}

interface ShortCircuitAnalysisResultsLimitViolation {
    current: number;
    limitType?: string | null;
    limitMin?: number | null;
    limitMax?: number | null;
}

interface ShortCircuitAnalysisResultsFeederResult {
    connectableId: string;
    current: number;
    linkedElementId: string;
    side?: string;
}

export function ShortCircuitAnalysisResultTable({
    result,
    columnDefs,
    analysisType,
    isFetching,
    onRowDataUpdated,
    onDisplayedColumnsChanged,
    computationStatus,
    hasColumnFilters,
    onGridReady,
}: ShortCircuitAnalysisResultTableProps) {
    const intl = useIntl();
    const theme = useTheme();

    const getRowStyle = useCallback(
        (params: RowClassParams) => {
            if (!params?.data?.linkedElementId) {
                return {
                    backgroundColor: theme.selectedRow.background,
                };
            }
            return undefined;
        },
        [theme.selectedRow.background]
    );

    const getCurrent = useCallback(
        (x: SCAFaultResult | SCAFeederResult) => {
            let current = Number.NaN;
            if (analysisType === ShortCircuitAnalysisType.ALL_BUSES) {
                current = x.current;
            } else if (analysisType === ShortCircuitAnalysisType.ONE_BUS) {
                current = x.positiveMagnitude;
            }
            return current;
        },
        [analysisType]
    );

    const flattenResult = useCallback(
        (shortCircuitAnalysisResult: SCAFaultResult[]) => {
            const rows: ShortCircuitAnalysisAGGridResult[] = [];

            shortCircuitAnalysisResult?.forEach((faultResult: SCAFaultResult) => {
                const { fault } = faultResult;
                const limitViolations = faultResult.limitViolations ?? [];
                let firstLimitViolation;
                if (limitViolations.length > 0) {
                    const lv = limitViolations[0];
                    firstLimitViolation = {
                        limitType: lv.limitType,
                    };
                }

                const current = getCurrent(faultResult);
                const { deltaCurrentIpMax } = faultResult.shortCircuitLimits;
                const { deltaCurrentIpMin } = faultResult.shortCircuitLimits;

                rows.push({
                    faultId: fault.id,
                    elementId: fault.elementId,
                    voltageLevel: fault.voltageLevelId,
                    faultType: fault.faultType,
                    shortCircuitPower: faultResult.shortCircuitPower,
                    limitMin: faultResult.shortCircuitLimits.ipMin,
                    limitMax: faultResult.shortCircuitLimits.ipMax,
                    deltaCurrentIpMax,
                    deltaCurrentIpMin,
                    current,
                    connectableId: '',
                    ...firstLimitViolation,
                });
                limitViolations.slice(1).forEach((lv) => {
                    rows.push({
                        limitType: lv.limitType,
                        limitMin: lv.limitType === 'LOW_SHORT_CIRCUIT_CURRENT' ? lv.limit : null,
                        limitMax: lv.limitType === 'HIGH_SHORT_CIRCUIT_CURRENT' ? lv.limit : null,
                        current: lv.value,
                        elementId: '',
                        voltageLevel: '',
                        faultType: '',
                        connectableId: '',
                    });
                });
                const feederResults = faultResult.feederResults ?? [];
                feederResults.forEach((feederResult) => {
                    const feederCurrent = getCurrent(feederResult);
                    const side = analysisType === ShortCircuitAnalysisType.ONE_BUS ? feederResult.side : undefined;

                    rows.push({
                        connectableId: feederResult.connectableId,
                        linkedElementId: fault.id,
                        current: feederCurrent,
                        elementId: '',
                        voltageLevel: '',
                        faultType: '',
                        limitType: '',
                        side,
                    });
                });
            });
            return rows;
        },
        [getCurrent, analysisType]
    );

    const rows = useMemo(() => {
        if (result) {
            return flattenResult(result);
        }
        return undefined;
    }, [flattenResult, result]);

    const defaultColDef = useMemo(
        () => ({
            suppressMovable: true,
            resizable: true,
            flex: 1,
            cellRenderer: DefaultCellRenderer,
        }),
        []
    );

    const rowsToShow = getRows(rows, computationStatus);
    const messages = useIntlResultStatusMessages(intl, true, hasColumnFilters);
    const noRowsMessage = getNoRowsMessage(messages, rows, computationStatus, !isFetching);

    const handleRowDataUpdated = useCallback(
        (event: RowDataUpdatedEvent) => {
            if (event?.api) {
                onRowDataUpdated(event);
            }
        },
        [onRowDataUpdated]
    );

    return (
        <Box sx={{ flexGrow: 1 }}>
            <CustomAGGrid
                rowData={rowsToShow}
                defaultColDef={defaultColDef}
                onGridReady={onGridReady}
                getRowStyle={getRowStyle}
                columnDefs={columnDefs}
                overlayNoRowsTemplate={noRowsMessage}
                onRowDataUpdated={handleRowDataUpdated}
                onDisplayedColumnsChanged={onDisplayedColumnsChanged}
                overrideLocales={AGGRID_LOCALES}
                onModelUpdated={({ api }) => {
                    if (api.getDisplayedRowCount()) {
                        api.hideOverlay();
                    } else {
                        api.showNoRowsOverlay();
                    }
                }}
            />
        </Box>
    );
}
