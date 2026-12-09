/*
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { useCallback } from 'react';
import { Button, type ButtonProps } from '@mui/material';
import { FormattedMessage } from 'react-intl';
import { downloadCsv } from '../../../utils';
import { ExportCsvButton } from './export-csv-button';

export interface CsvDownloadButtonProps {
    labelId: string;
    data: () => unknown[];
    fileName: string;
    language?: string;
    // When true, render the shared ExportCsvButton (icon) instead of a plain text Button.
    withExportButton?: boolean;
    withTooltip?: boolean;
    disabled?: boolean;
    variant?: ButtonProps['variant'];
}

export function CsvDownloadButton({
    labelId,
    data,
    fileName,
    language,
    withExportButton = false,
    withTooltip = false,
    disabled,
    variant = 'outlined',
}: Readonly<CsvDownloadButtonProps>) {
    const handleClick = useCallback(
        () => downloadCsv({ data: data(), fileName, language }),
        [data, fileName, language]
    );

    return withExportButton ? (
        <ExportCsvButton labelId={labelId} withTooltip={withTooltip} disabled={disabled} onClick={handleClick} />
    ) : (
        <Button variant={variant} disabled={disabled} onClick={handleClick}>
            <FormattedMessage id={labelId} />
        </Button>
    );
}
