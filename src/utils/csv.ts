/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import Papa from 'papaparse';
import { getCsvDelimiter } from './langs';

// Lets Excel detect the UTF-8 encoding
const UTF8_BOM = '\uFEFF';

export interface DownloadCsvParams {
    /** Rows as arrays of cells, or as objects (their keys then make the header row). */
    data: unknown[];
    /** Without extension: ".csv" is appended. */
    fileName: string;
    language: string | undefined;
}

export function downloadCsv({ data, fileName, language }: DownloadCsvParams): void {
    const content = Papa.unparse(data as unknown[][] | object[], { delimiter: getCsvDelimiter(language) });
    const blob = new Blob([UTF8_BOM + content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${fileName}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}
