/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { type ChangeEvent, type ReactNode, useCallback, useRef, useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { Button, Grid, IconButton, type SxProps, type Theme, Tooltip, Typography } from '@mui/material';
import Papa, { type ParseConfig, type ParseResult } from 'papaparse';
import { getCsvDelimiter, hasNonEmptyRows } from '../../../utils';
import { CsvPickerConfirmationDialog } from './csv-picker-confirmation-dialog';
import { useCustomFormContext } from '../reactHookForm';

type CsvPickerCallbacks<TData> =
    | {
          onComplete: (results: ParseResult<TData>, file: File) => void;
          onAppend?: never;
          onReplace?: never;
      }
    | {
          onComplete?: never;
          onAppend: (results: ParseResult<TData>, file: File) => void;
          onReplace: (results: ParseResult<TData>, file: File) => void;
      };

export type CsvPickerProps<TData = unknown> = {
    label: string;
    /**
     * When provided, the picker is rendered as an icon button (with `label` as tooltip)
     * instead of the file name and text button.
     */
    icon?: ReactNode;
    /** Style applied to the icon button, only used with `icon`. */
    iconButtonSx?: SxProps<Theme>;
    /**
     * Columns that must be present in the imported file. The file is accepted as soon as it
     * contains every column listed here, in any order; any column that matches none of them is
     * ignored (not rejected). Pass an empty array to accept any header.
     */
    requiredColumns: string[];
    maxLineNumber?: number;
    disabled?: boolean;
    language: string;
    parseConfig?: Omit<Partial<ParseConfig<TData>>, 'complete' | 'step' | 'chunk'>;
    selectedFile?: File;
    onFileChange?: (file: File | undefined) => void;
    onFileError: (error: string | undefined) => void;
    getTableData?: () => unknown[];
} & CsvPickerCallbacks<TData>;

export function CsvPicker<TData = unknown>({
    label,
    icon,
    iconButtonSx,
    requiredColumns,
    maxLineNumber,
    disabled = false,
    language,
    parseConfig,
    selectedFile,
    onFileChange,
    onFileError,
    onComplete,
    onAppend,
    onReplace,
    getTableData,
}: CsvPickerProps<TData>) {
    const intl = useIntl();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [pendingImport, setPendingImport] = useState<{
        results: ParseResult<TData>;
        file: File;
    } | null>(null);

    const { isReadOnly } = useCustomFormContext();

    const handleUploadAccepted = useCallback(
        (results: ParseResult<TData>, acceptedFile: File) => {
            const actualHeader = Object.keys(results.data[0] ?? {});
            const isHeaderValid = requiredColumns.every((column) => actualHeader.includes(column));
            if (results.data.length === 0) {
                onFileError(intl.formatMessage({ id: 'noDataInCsvFile' }, { filename: acceptedFile.name }));
            } else if (!isHeaderValid) {
                console.warn('Wrong CSV headers');
                console.warn('Required:', requiredColumns);
                console.warn('Actual:', actualHeader);
                onFileError(intl.formatMessage({ id: 'wrongCsvHeadersError' }, { filename: acceptedFile.name }));
            } else if (maxLineNumber && results.data.length > maxLineNumber) {
                onFileError(
                    intl.formatMessage(
                        { id: 'tooManyLinesInCsvFile' },
                        { value: maxLineNumber, filename: acceptedFile.name }
                    )
                );
            } else {
                onFileError(undefined);
                if (onAppend && onReplace) {
                    if (hasNonEmptyRows(getTableData?.())) {
                        setPendingImport({ results, file: acceptedFile });
                    } else {
                        onReplace(results, acceptedFile);
                        onFileChange?.(acceptedFile);
                    }
                } else {
                    onComplete?.(results, acceptedFile);
                    onFileChange?.(acceptedFile);
                }
            }
        },
        [requiredColumns, intl, maxLineNumber, onAppend, onComplete, onFileChange, onFileError, onReplace, getTableData]
    );

    const handleFileSelected = useCallback(
        (event: ChangeEvent<HTMLInputElement>) => {
            const file = event.target.files?.[0];
            if (!file) {
                return;
            }
            // Allows picking the same file again
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
            Papa.parse<TData>(file, {
                header: true,
                skipEmptyLines: true,
                comments: '#',
                delimiter: getCsvDelimiter(language),
                ...parseConfig,
                complete: (results) => handleUploadAccepted(results, file),
            });
        },
        [language, parseConfig, handleUploadAccepted]
    );

    const fileInput = (
        <input
            ref={fileInputRef}
            type="file"
            accept=".csv,text/csv"
            hidden
            disabled={disabled}
            onChange={handleFileSelected}
        />
    );

    return (
        <>
            {icon ? (
                !isReadOnly && (
                    <Tooltip title={<FormattedMessage id={label} />}>
                        <span>
                            <IconButton component="label" sx={iconButtonSx} disabled={disabled}>
                                {icon}
                                {fileInput}
                            </IconButton>
                        </span>
                    </Tooltip>
                )
            ) : (
                <Grid
                    container
                    spacing={1}
                    wrap="nowrap"
                    sx={{
                        alignItems: 'center',
                        justifyContent: 'right',
                    }}
                >
                    <Grid>
                        <Tooltip title={selectedFile?.name}>
                            <Typography sx={{ fontWeight: 'bold', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                {selectedFile ? selectedFile.name : <FormattedMessage id="uploadMessage" />}
                            </Typography>
                        </Tooltip>
                    </Grid>
                    {!isReadOnly && (
                        <Grid size="auto">
                            <Button component="label" variant={selectedFile ? 'contained' : 'text'} disabled={disabled}>
                                <FormattedMessage id={label} />
                                {fileInput}
                            </Button>
                        </Grid>
                    )}
                </Grid>
            )}
            {!isReadOnly && onAppend && onReplace && (
                <CsvPickerConfirmationDialog
                    pendingImport={pendingImport}
                    onReplace={(r, f) => {
                        onReplace(r, f);
                        onFileChange?.(f);
                    }}
                    onAppend={(r, f) => {
                        onAppend(r, f);
                        onFileChange?.(f);
                    }}
                    onClose={() => setPendingImport(null)}
                />
            )}
        </>
    );
}
