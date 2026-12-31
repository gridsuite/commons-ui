/*
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * SPDX-License-Identifier: MPL-2.0
 */

import type { IntlShape } from 'react-intl';
import type { ParseConfig } from 'papaparse';
import { v4 as uuid4 } from 'uuid';
import { FieldConstants, type GsLang, transformIfFrenchNumber } from '../../../utils';
import { TABULAR_BOOLEAN, TABULAR_NUMBER, TabularFieldConstants } from './tabular.constants';
import type { TabularField } from './tabular.types';
import { getFieldTypeErrorMessage, isFieldTypeOk } from './tabular.utils';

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

const isNumberOrBooleanField = (
    fieldDef: TabularField | undefined
): fieldDef is TabularField & { type: typeof TABULAR_NUMBER | typeof TABULAR_BOOLEAN } =>
    fieldDef?.type === TABULAR_NUMBER || fieldDef?.type === TABULAR_BOOLEAN;

/**
 * Types the CSV cells from their field definition: only number and boolean columns are converted,
 * any other column (ids, names, enums, user added properties...) stays a string.
 */
export const makeCsvParseConfig = (
    getFieldDef: (key: string) => TabularField | undefined,
    language: GsLang
): Partial<ParseConfig<CsvRow>> => ({
    dynamicTyping: (field: string | number) => isNumberOrBooleanField(getFieldDef(String(field))),
    transform: (value: string, field: string | number) => {
        const trimmedValue = value.trim();
        if (trimmedValue === '') {
            return null;
        }
        return getFieldDef(String(field))?.type === TABULAR_NUMBER
            ? transformIfFrenchNumber(trimmedValue, language)
            : trimmedValue;
    },
});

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

const getFieldLabel = (intl: IntlShape, key: string, fieldDef: TabularField | undefined) => {
    const labelId = fieldDef?.name ?? fieldDef?.id ?? key;
    // Fall back to the raw column name when it has no translation
    const label = intl.messages[labelId] === undefined ? labelId : intl.formatMessage({ id: labelId });
    return `${label}${fieldDef?.index ? ` ${fieldDef.index}` : ''}`;
};

export function getCsvErrorMessage(error: CsvCellError, intl: IntlShape): string {
    switch (error.kind) {
        case 'required':
            return intl.formatMessage(
                { id: 'FieldRequired' },
                { requiredFieldNameInError: getFieldLabel(intl, error.key, error.fieldDef) }
            );
        case 'requiredIf':
            return intl.formatMessage(
                { id: 'DependantFieldMissing' },
                {
                    requiredField: getFieldLabel(intl, error.key, error.fieldDef),
                    dependantField: getFieldLabel(intl, error.fieldDef.requiredIf?.id ?? '', undefined),
                }
            );
        case 'type':
        default:
            return getFieldTypeErrorMessage(
                getFieldLabel(intl, error.key, error.fieldDef),
                error.fieldDef?.type ?? '',
                intl,
                error.fieldDef?.options
            );
    }
}

export function applyCsvError(
    error: CsvCellError,
    setError: (name: string, error: { type: string; message?: string }) => void,
    intl: IntlShape
) {
    setError(TabularFieldConstants.MODIFICATIONS_TABLE, {
        type: 'custom',
        message: getCsvErrorMessage(error, intl),
    });
}

export const makeEmptyRow = (columnIds: string[]): CsvRow => ({
    [FieldConstants.AG_GRID_ROW_UUID]: uuid4(),
    ...Object.fromEntries(columnIds.map((id) => [id, null])),
});
