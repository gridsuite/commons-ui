/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { useCallback } from 'react';
import type { DisplayedColumnsChangedEvent, GridReadyEvent } from 'ag-grid-community';
import type { TablePaginationProps } from '@mui/material';
import { CustomTablePagination } from '../../../components';
import { RESULT_PAGE_OPTIONS } from '../common/utils';
import { PccMinResultTable } from './pcc-min-result-table';
import type { PccMinResultViewProps } from './pcc-min-result.type';

export function PccMinResultView({
    result,
    isFetching,
    computationStatus,
    hasColumnFilters,
    pagination,
    onVoltageLevelClick,
    onCsvHeadersChange,
    onCsvButtonDisabledChange,
    onGridReady,
    onDisplayedColumnsChanged,
    customTablePaginationProps,
}: PccMinResultViewProps) {
    const { count, page, rowsPerPage, onPageChange, onRowsPerPageChange } = pagination;

    const handlePageChange = useCallback<NonNullable<TablePaginationProps['onPageChange']>>(
        (event, newPage) => onPageChange(event, newPage),
        [onPageChange]
    );

    const handleRowsPerPageChange = useCallback<NonNullable<TablePaginationProps['onRowsPerPageChange']>>(
        (event) => onRowsPerPageChange(event),
        [onRowsPerPageChange]
    );

    return (
        <>
            <PccMinResultTable
                result={result}
                isFetching={isFetching}
                computationStatus={computationStatus}
                hasColumnFilters={hasColumnFilters}
                onVoltageLevelClick={onVoltageLevelClick}
                onCsvHeadersChange={onCsvHeadersChange}
                onCsvButtonDisabledChange={onCsvButtonDisabledChange}
                onGridReady={onGridReady as (event: GridReadyEvent) => void}
                onDisplayedColumnsChanged={
                    onDisplayedColumnsChanged as ((event: DisplayedColumnsChangedEvent) => void) | undefined
                }
            />
            <CustomTablePagination
                rowsPerPageOptions={RESULT_PAGE_OPTIONS}
                count={count}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handlePageChange}
                onRowsPerPageChange={handleRowsPerPageChange}
                {...customTablePaginationProps}
            />
        </>
    );
}
