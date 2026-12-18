/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Chip } from '@mui/material';
import { Check, ErrorOutlineOutlined } from '@mui/icons-material';
import type { ColDef, ICellRendererParams, ValueGetterParams } from 'ag-grid-community';
import type { FieldValues } from 'react-hook-form';
import { type IntlShape, useIntl } from 'react-intl';
import type { Schema } from 'yup';

export const STATUS_COLUMN_ID = 'status';

export enum ValidationStatus {
    SUCCESS = 'SUCCESS',
    FAILURE = 'FAILURE',
}

export interface StatusColumnParams {
    /** Schema a single row must satisfy, shared with the form validation */
    rowSchema: Schema;
    /** Rows that are not validated (e.g. blank rows dropped on save) get no status */
    isIgnoredRow?: (row: FieldValues) => boolean;
}

export interface ValidationStatusParams extends StatusColumnParams {
    row?: FieldValues;
}

export const getValidationStatus = ({ row, rowSchema, isIgnoredRow }: ValidationStatusParams) => {
    if (!row || isIgnoredRow?.(row)) {
        return undefined;
    }
    return rowSchema.isValidSync(row) ? ValidationStatus.SUCCESS : ValidationStatus.FAILURE;
};

export function StatusChip({ status }: Readonly<{ status?: ValidationStatus }>) {
    const intl = useIntl();
    if (status === ValidationStatus.SUCCESS) {
        return (
            <Chip
                size="small"
                variant="outlined"
                icon={<Check color="success" />}
                label={intl.formatMessage({ id: 'agGridTable/statusSuccess' })}
                sx={{ border: 'none' }}
            />
        );
    }
    if (status === ValidationStatus.FAILURE) {
        return (
            <Chip
                size="small"
                variant="outlined"
                color="error"
                icon={<ErrorOutlineOutlined />}
                label={intl.formatMessage({ id: 'agGridTable/statusFailure' })}
            />
        );
    }
    return null;
}

function StatusCellRenderer({ value }: Readonly<ICellRendererParams<FieldValues, ValidationStatus | undefined>>) {
    return <StatusChip status={value ?? undefined} />;
}

/**
 * Status column for a CustomAgGridTable: each row is checked against `rowSchema`.
 * Cells that write into the form instead of using an AG Grid editor must refresh their row for the status to follow.
 */
export const makeStatusColumnDef = ({
    intl,
    rowSchema,
    isIgnoredRow,
    extraColDef,
}: StatusColumnParams & {
    intl: IntlShape;
    extraColDef?: Partial<ColDef>;
}): ColDef => ({
    headerName: intl.formatMessage({ id: 'agGridTable/statusColumn' }),
    colId: STATUS_COLUMN_ID,
    valueGetter: ({ data }: ValueGetterParams) => getValidationStatus({ row: data, rowSchema, isIgnoredRow }),
    cellRenderer: StatusCellRenderer,
    editable: false,
    sortable: true,
    ...extraColDef,
});
