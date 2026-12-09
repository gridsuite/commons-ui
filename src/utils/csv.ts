/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import Papa from 'papaparse';
import { getCsvDelimiter } from './langs';

const UTF8_BOM = '\uFEFF';
const CSV_EXTENSION = '.csv';

export interface DownloadCsvParams {
    /** Rows as arrays of cells, or as objects (their keys then make the header row). */
    data: unknown[];
    fileName: string;
    language: string | undefined;
    /** Lets Excel detect the UTF-8 encoding. */
    bom?: boolean;
}

export function downloadCsv({ data, fileName, language, bom = true }: DownloadCsvParams): void {
    const content = Papa.unparse(data as unknown[][] | object[], { delimiter: getCsvDelimiter(language) });
    const blob = new Blob([bom ? UTF8_BOM + content : content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName.toLowerCase().endsWith(CSV_EXTENSION) ? fileName : fileName + CSV_EXTENSION;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}
