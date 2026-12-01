/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { useCallback, useMemo, useRef } from 'react';
import { useIntl } from 'react-intl';
import { Box, Button, LinearProgress } from '@mui/material';
import { AgGridReact } from 'ag-grid-react';
import type { ColDef, DisplayedColumnsChangedEvent, ICellRendererParams, RowDataUpdatedEvent } from 'ag-grid-community';
import {
    ColumnContext,
    CustomAGGrid,
    CustomAggridComparatorFilter,
    DefaultCellRenderer,
    FilterDataTypes,
    FilterNumberComparators,
    FilterTextComparators,
    makeAgGridCustomHeaderColumn,
    OverflowableText,
    TableType,
} from '../../../components';
import { getRows, MuiStyles, RunningStatus } from '../../../utils';
import { useOpenLoaderShortWait } from '../../../hooks';
import { useIntlResultStatusMessages } from '../hooks';
import { getNoRowsMessage } from '../utils';
import { RESULTS_LOADING_DELAY } from '../constants';
import { PccMinResultTableProps } from './pcc-min-result.type';
import { AGGRID_LOCALES } from '../../../translations/not-intl/aggrid-locales';

const PCCMIN_ANALYSIS_RESULT_SORT_STORE = 'pccminAnalysisResult';
const PCCMIN_RESULT = 'pccMinResults';

const FROM_COLUMN_TO_FIELD_PCC_MIN: Record<string, string> = {
    busId: 'busId',
    voltageLevelId: 'voltageLevelId',
    limitingEquipment: 'limitingEquipment',
    pccMinTri: 'pccMinTri',
    iccMinTri: 'iccMinTri',
    r: 'r',
    x: 'x',
};

const textFilterParams = {
    dataType: FilterDataTypes.TEXT,
    comparators: [FilterTextComparators.STARTS_WITH, FilterTextComparators.CONTAINS],
};

const numericFilterParams = {
    dataType: FilterDataTypes.NUMBER,
    comparators: [
        FilterNumberComparators.EQUALS,
        FilterNumberComparators.NOT_EQUAL,
        FilterNumberComparators.LESS_THAN_OR_EQUAL,
        FilterNumberComparators.GREATER_THAN_OR_EQUAL,
    ],
};

const resultsStyles = {
    sldLink: {
        color: 'node.background',
        maxWidth: '100%',
    },
} as const satisfies MuiStyles;

const styles = {
    gridContainer: { display: 'flex', flexDirection: 'column', height: '100%' },
    grid: { flexGrow: 1, minHeight: 0 },
};

export function PccMinResultTable({
    result,
    isFetching,
    computationStatus,
    hasColumnFilters,
    onVoltageLevelClick,
    onCsvHeadersChange,
    onCsvButtonDisabledChange,
    onGridReady,
    onDisplayedColumnsChanged,
}: PccMinResultTableProps) {
    const intl = useIntl();
    const gridRef = useRef<AgGridReact>(null);

    const voltageLevelIdRenderer = useCallback(
        (props: ICellRendererParams) => {
            const { value } = props;

            if (!value) {
                return null;
            }

            return (
                <Button sx={resultsStyles.sldLink} onClick={() => onVoltageLevelClick?.(String(value))}>
                    <OverflowableText text={String(value)} />
                </Button>
            );
        },
        [onVoltageLevelClick]
    );

    const columns = useMemo(() => {
        const sortParams: ColumnContext['sortParams'] = {
            table: PCCMIN_ANALYSIS_RESULT_SORT_STORE,
            tab: PCCMIN_RESULT,
        };

        const filterParams = {
            type: TableType.PccMin,
            tab: PCCMIN_RESULT,
        };

        const createFilterContext = (
            filterDefinition: Pick<
                Required<ColumnContext>['filterComponentParams']['filterParams'],
                'dataType' | 'comparators'
            >,
            numeric = false,
            fractionDigits?: number
        ) => ({
            sortParams,
            ...filterParams,
            ...(numeric ? { numeric: true, fractionDigits } : {}),
            filterComponent: CustomAggridComparatorFilter,
            filterComponentParams: {
                filterParams: {
                    ...filterDefinition,
                    ...filterParams,
                },
            },
        });

        const columnsMeta = [
            { colId: 'busId', headerKey: 'Bus', filterDef: textFilterParams },
            {
                colId: 'voltageLevelId',
                headerKey: 'busVoltageLevel',
                filterDef: textFilterParams,
                cellRenderer: voltageLevelIdRenderer,
            },
            { colId: 'limitingEquipment', headerKey: 'Contingency', filterDef: textFilterParams },
            {
                colId: 'pccMinTri',
                headerKey: 'PccMinTri',
                filterDef: numericFilterParams,
                numeric: true,
                fractionDigits: 2,
            },
            {
                colId: 'iccMinTri',
                headerKey: 'IccMinTri',
                filterDef: numericFilterParams,
                numeric: true,
                fractionDigits: 2,
            },
            {
                colId: 'r',
                headerKey: 'rOhm',
                filterDef: numericFilterParams,
                numeric: true,
                fractionDigits: 2,
            },
            {
                colId: 'x',
                headerKey: 'xOhm',
                filterDef: numericFilterParams,
                numeric: true,
                fractionDigits: 2,
            },
        ];

        return columnsMeta.map(
            ({ colId, headerKey, filterDef, numeric, fractionDigits, cellRenderer }) =>
                makeAgGridCustomHeaderColumn({
                    colId,
                    field: FROM_COLUMN_TO_FIELD_PCC_MIN[colId],
                    headerName: intl.formatMessage({ id: headerKey }),
                    context: createFilterContext(filterDef, numeric, fractionDigits),
                    minWidth: numeric ? undefined : 180,
                    cellRenderer,
                }) as ColDef
        );
    }, [intl, voltageLevelIdRenderer]);

    const defaultColDef = useMemo(
        () => ({
            suppressMovable: true,
            resizable: true,
            flex: 1,
            cellRenderer: DefaultCellRenderer,
        }),
        []
    );

    const rowsToShow = getRows(result, computationStatus);
    const statusMessage = useIntlResultStatusMessages(intl, true, hasColumnFilters);
    const noRowMessage = getNoRowsMessage(statusMessage, result, computationStatus, !isFetching);

    const showLoader = useOpenLoaderShortWait({
        isLoading:
            computationStatus === RunningStatus.RUNNING || computationStatus === RunningStatus.PRELOADING || isFetching,
        delay: RESULTS_LOADING_DELAY,
    });

    const handleRowDataUpdated = useCallback(
        (event: RowDataUpdatedEvent) => {
            if (event.api) {
                onCsvButtonDisabledChange(event.api.getDisplayedRowCount() === 0);
            }
        },
        [onCsvButtonDisabledChange]
    );

    const handleDisplayedColumnsChanged = useCallback(
        (event: DisplayedColumnsChangedEvent) => {
            if (!event.api) {
                return;
            }

            onCsvHeadersChange(
                event.api
                    .getAllDisplayedColumns()
                    ?.map((column) => column.getColDef().headerName ?? column.getColId()) ?? []
            );
            onDisplayedColumnsChanged?.(event);
        },
        [onCsvHeadersChange, onDisplayedColumnsChanged]
    );

    return (
        <Box sx={styles.gridContainer}>
            {showLoader && <LinearProgress sx={{ height: 4 }} />}

            <Box sx={styles.grid}>
                <CustomAGGrid
                    ref={gridRef}
                    rowData={rowsToShow}
                    defaultColDef={defaultColDef}
                    columnDefs={columns}
                    onRowDataUpdated={handleRowDataUpdated}
                    onGridReady={onGridReady}
                    onDisplayedColumnsChanged={handleDisplayedColumnsChanged}
                    overlayNoRowsTemplate={noRowMessage}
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
        </Box>
    );
}
