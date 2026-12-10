/*
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * SPDX-License-Identifier: MPL-2.0
 */

import type { IntlShape } from 'react-intl';
import { v4 as uuid4 } from 'uuid';
import { FieldConstants } from '../../../utils';
import { TabularFieldConstants } from './tabular.constants';
import type { TabularField } from './tabular.types';
import { isFieldTypeOk, setFieldTypeError } from './tabular.utils';

export type CsvRow = Record<string, unknown>;

export type CsvCellError =
    | { kind: 'required'; key: string; fieldDef: TabularField }
    | { kind: 'requiredIf'; key: string; fieldDef: TabularField }
    | { kind: 'type'; key: string; fieldDef: TabularField | undefined };

export interface FindCsvErrorOptions {
    getFieldDef: (key: string) => TabularField | undefined;
    checkRequired?: boolean;
    checkRequiredIf?: boolean;
    /** Returns true to skip every check on this cell. */
    skipCell?: (key: string, value: unknown, fieldDef: TabularField | undefined) => boolean;
}

const isMissing = (value: unknown) => value === undefined || value === null;

function checkCell(
    row: CsvRow,
    key: string,
    value: unknown,
    { getFieldDef, checkRequired = false, checkRequiredIf = false, skipCell }: FindCsvErrorOptions
): CsvCellError | undefined {
    const fieldDef = getFieldDef(key);
    if (skipCell?.(key, value, fieldDef)) {
        return undefined;
    }
    if (checkRequired && fieldDef?.required && isMissing(value)) {
        return { kind: 'required', key, fieldDef };
    }
    if (checkRequiredIf && fieldDef?.requiredIf && !isMissing(row[fieldDef.requiredIf.id]) && isMissing(value)) {
        return { kind: 'requiredIf', key, fieldDef };
    }
    if (!isFieldTypeOk(value, fieldDef)) {
        return { kind: 'type', key, fieldDef };
    }
    return undefined;
}

/** Scans the imported rows cell by cell and returns the first error found. */
export function findFirstCsvError(rows: CsvRow[], options: FindCsvErrorOptions): CsvCellError | undefined {
    let error: CsvCellError | undefined;
    rows.some((row) =>
        Object.entries(row).some(([key, value]) => {
            error = checkCell(row, key, value, options);
            return error !== undefined;
        })
    );
    return error;
}

const getFieldLabel = (intl: IntlShape, key: string, fieldDef: TabularField | undefined) =>
    `${intl.formatMessage({ id: fieldDef?.name ?? fieldDef?.id ?? key })}${fieldDef?.index ? ` ${fieldDef.index}` : ''}`;

export function applyCsvError(
    error: CsvCellError,
    setError: (name: string, error: { type: string; message?: string }) => void,
    intl: IntlShape
) {
    switch (error.kind) {
        case 'required':
            setError(TabularFieldConstants.MODIFICATIONS_TABLE, {
                type: 'custom',
                message: intl.formatMessage(
                    { id: 'FieldRequired' },
                    { requiredFieldNameInError: getFieldLabel(intl, error.key, error.fieldDef) }
                ),
            });
            break;
        case 'requiredIf':
            setError(TabularFieldConstants.MODIFICATIONS_TABLE, {
                type: 'custom',
                message: intl.formatMessage(
                    { id: 'DependantFieldMissing' },
                    {
                        requiredField: getFieldLabel(intl, error.key, error.fieldDef),
                        dependantField: getFieldLabel(intl, error.fieldDef.requiredIf?.id ?? '', undefined),
                    }
                ),
            });
            break;
        case 'type':
            setFieldTypeError(
                getFieldLabel(intl, error.key, error.fieldDef),
                error.fieldDef?.type ?? '',
                TabularFieldConstants.MODIFICATIONS_TABLE,
                setError,
                intl,
                error.fieldDef?.options
            );
            break;
        // no default
    }
}

export const makeEmptyRow = (columnIds: string[]): CsvRow => ({
    [FieldConstants.AG_GRID_ROW_UUID]: uuid4(),
    ...Object.fromEntries(columnIds.map((id) => [id, null])),
});
