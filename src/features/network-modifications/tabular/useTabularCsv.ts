/*
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * SPDX-License-Identifier: MPL-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { type FieldValues, type UseFieldArrayReturn, useWatch } from 'react-hook-form';
import { type CsvProps, useCustomFormContext } from '../../../components';
import { TabularFieldConstants } from './tabular.constants';
import { type CsvRow, makeEmptyRow } from './tabularCsv';

export interface UseTabularCsvParams {
    columnIds: string[];
    commentLines: string[][];
    fileName: string;
    language: string;
    showCsvFileName?: boolean;
}

/** CSV state and helpers shared by the tabular modification forms. */
export function useTabularCsv({
    columnIds,
    commentLines,
    fileName,
    language,
    showCsvFileName = true,
}: UseTabularCsvParams) {
    const { setValue, clearErrors, getValues } = useCustomFormContext();
    const tableRef = useRef<UseFieldArrayReturn<FieldValues, string>>(null);
    const [selectedFile, setSelectedFile] = useState<File | undefined>();
    const [fileErrorMessage, setFileErrorMessage] = useState<string | undefined>();

    const csvFileName = useWatch({ name: TabularFieldConstants.CSV_FILENAME });

    useEffect(() => {
        if (!showCsvFileName) {
            return;
        }
        setSelectedFile(csvFileName ? new File([], csvFileName) : undefined);
    }, [csvFileName, showCsvFileName]);

    const getRows = useCallback(
        () => (getValues(TabularFieldConstants.MODIFICATIONS_TABLE) ?? []) as CsvRow[],
        [getValues]
    );

    const resetCsv = useCallback(() => {
        setValue(TabularFieldConstants.CSV_FILENAME, undefined);
        setSelectedFile(undefined);
        setFileErrorMessage(undefined);
        clearErrors(TabularFieldConstants.MODIFICATIONS_TABLE);
        tableRef.current?.replace([]);
    }, [clearErrors, setValue]);

    const getTemplateData = useCallback(() => [columnIds, ...commentLines], [columnIds, commentLines]);

    const getTableData = useCallback(
        () => [...getTemplateData(), ...getRows().map((row) => columnIds.map((id) => row[id] ?? ''))],
        [columnIds, getTemplateData, getRows]
    );

    const csvProps = useMemo<CsvProps>(
        () => ({ fileName, language, getTableData }),
        [fileName, language, getTableData]
    );

    const makeDefaultRowData = useCallback(() => makeEmptyRow(columnIds), [columnIds]);

    return {
        tableRef,
        selectedFile,
        setSelectedFile,
        fileErrorMessage,
        setFileErrorMessage,
        getRows,
        resetCsv,
        getTemplateData,
        csvProps,
        makeDefaultRowData,
    };
}
