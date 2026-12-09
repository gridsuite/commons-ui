/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { useCallback, useMemo, useRef } from 'react';
import { useIntl } from 'react-intl';
import { Box, LinearProgress } from '@mui/material';
import { AgGridReact } from 'ag-grid-react';
import type { ColDef, DisplayedColumnsChangedEvent, GridReadyEvent, RowDataUpdatedEvent } from 'ag-grid-community';
import { CustomAGGrid, DefaultCellRenderer } from '../../../components';
import { getRows, RunningStatus } from '../../../utils';
import { useOpenLoaderShortWait } from '../../../hooks';
import { useIntlResultStatusMessages } from '../hooks';
import { getNoRowsMessage } from '../utils';
import { RESULTS_LOADING_DELAY } from '../constants';
import { AGGRID_LOCALES } from '../../../translations/not-intl/aggrid-locales';
import { SinglePccMinResultInfos } from './pcc-min-result.type';

const styles = {
    gridContainer: { display: 'flex', flexDirection: 'column', height: '100%' },
    grid: { flexGrow: 1, minHeight: 0 },
};

export interface PccMinResultTableProps {
    result: SinglePccMinResultInfos[] | undefined;
    columnDefs: ColDef[];
    isFetching: boolean;
    computationStatus: string;
    hasColumnFilters: boolean;
    onCsvHeadersChange: (headers: string[]) => void;
    onCsvButtonDisabledChange: (disabled: boolean) => void;
    onGridReady: (event: GridReadyEvent) => void;
    onDisplayedColumnsChanged?: (event: DisplayedColumnsChangedEvent) => void;
}

export function PccMinResultTable({
    result,
    columnDefs,
    isFetching,
    computationStatus,
    hasColumnFilters,
    onCsvHeadersChange,
    onCsvButtonDisabledChange,
    onGridReady,
    onDisplayedColumnsChanged,
}: Readonly<PccMinResultTableProps>) {
    const intl = useIntl();
    const gridRef = useRef<AgGridReact>(null);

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
                    columnDefs={columnDefs}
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
