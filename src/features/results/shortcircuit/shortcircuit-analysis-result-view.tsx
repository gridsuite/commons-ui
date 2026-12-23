/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { useCallback } from 'react';
import { Box, LinearProgress } from '@mui/material';
import { RESULTS_LOADING_DELAY } from '../constants';
import { useOpenLoaderShortWait } from '../../../hooks';
import { RunningStatus } from '../../../utils';
import { CustomTablePagination } from '../../../components';
import { RESULT_PAGE_OPTIONS } from '../common/utils';
import { ResultsPaginationInput } from '../common/types';
import {
    ShortCircuitAnalysisResultTable,
    ShortCircuitAnalysisResultTableProps,
} from './shortcircuit-analysis-result-table';
import { SCAFaultResult } from './shortcircuit-analysis-result.type';

export interface ShortCircuitAnalysisResultViewProps extends ShortCircuitAnalysisResultTableProps {
    pagination: ResultsPaginationInput;
    customTablePaginationProps?: Record<string, unknown>;
}

export function ShortCircuitAnalysisResultView({
    analysisType,
    result,
    columnDefs,
    isFetching,
    computationStatus,
    hasColumnFilters,
    pagination,
    onRowDataUpdated,
    onDisplayedColumnsChanged,
    onGridReady,
    customTablePaginationProps,
}: ShortCircuitAnalysisResultViewProps) {
    const { count, page, rowsPerPage, onPageChange, onRowsPerPageChange } = pagination;

    const handleChangePage = useCallback(
        (_: React.MouseEvent<HTMLButtonElement, MouseEvent> | null, newPage: number) => {
            onPageChange(_, newPage);
        },
        [onPageChange]
    );

    const handleChangeRowsPerPage = useCallback(
        (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            onRowsPerPageChange(event);
        },
        [onRowsPerPageChange]
    );

    const openLoader = useOpenLoaderShortWait({
        isLoading:
            computationStatus === RunningStatus.RUNNING || computationStatus === RunningStatus.PRELOADING || isFetching,
        delay: RESULTS_LOADING_DELAY,
    });

    return (
        <>
            <Box sx={{ height: '4px' }}>{openLoader && <LinearProgress />}</Box>
            <ShortCircuitAnalysisResultTable
                result={result as SCAFaultResult[] | undefined}
                analysisType={analysisType}
                columnDefs={columnDefs}
                isFetching={isFetching}
                hasColumnFilters={hasColumnFilters}
                onDisplayedColumnsChanged={onDisplayedColumnsChanged}
                onRowDataUpdated={onRowDataUpdated}
                computationStatus={computationStatus}
                onGridReady={onGridReady}
            />
            <CustomTablePagination
                rowsPerPageOptions={RESULT_PAGE_OPTIONS}
                count={count}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                {...customTablePaginationProps}
            />
        </>
    );
}
