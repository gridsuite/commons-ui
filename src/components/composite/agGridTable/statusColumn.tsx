/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Chip } from '@mui/material';
import { Check, ErrorOutlineOutlined } from '@mui/icons-material';
import type { ColDef, IRowNode, ValueGetterParams } from 'ag-grid-community';
import { type FieldValues, useFormContext, type UseFormGetValues, useWatch } from 'react-hook-form';
import { type IntlShape, useIntl } from 'react-intl';
import type { Schema } from 'yup';
import { findRowIndexByUuid } from './agGridTable-utils';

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

interface StatusCellRendererProps extends StatusColumnParams {
    name: string;
    node: IRowNode;
}

function StatusCellRenderer({ name, node, ...options }: Readonly<StatusCellRendererProps>) {
    const { control, getValues } = useFormContext();
    const rowIndex = findRowIndexByUuid(getValues(name), node.data);
    // read the row from the form: node.data is not always up-to-date because ChipsArrayEditor writes into the form instead of using AGGrid API
    const row = useWatch({ control, name: `${name}.${rowIndex}` });
    return <StatusChip status={rowIndex < 0 ? undefined : getValidationStatus({ row, ...options })} />;
}

/**
 * Status column for a CustomAgGridTable bound to the form field `name`: each row is checked against `rowSchema`.
 */
export const makeStatusColumnDef = ({
    intl,
    getValues,
    name,
    rowSchema,
    isIgnoredRow,
    extraColDef,
}: StatusColumnParams & {
    intl: IntlShape;
    getValues: UseFormGetValues<FieldValues>;
    name: string;
    extraColDef?: Partial<ColDef>;
}): ColDef => ({
    headerName: intl.formatMessage({ id: 'agGridTable/statusColumn' }),
    colId: STATUS_COLUMN_ID,
    // we need the valueGetter to be able to sort
    valueGetter: ({ data }: ValueGetterParams) => {
        const rows = getValues(name);
        return getValidationStatus({ row: rows?.[findRowIndexByUuid(rows, data)], rowSchema, isIgnoredRow });
    },
    cellRenderer: StatusCellRenderer,
    cellRendererParams: { name, rowSchema, isIgnoredRow },
    editable: false,
    sortable: true,
    ...extraColDef,
});
