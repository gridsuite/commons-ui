/*
 * Copyright (c) 2025, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Button, type ButtonProps, IconButton } from '@mui/material';
import { FormattedMessage } from 'react-intl';
import { GetApp as GetAppIcon, Check as CheckIcon } from '@mui/icons-material';
import { CustomTooltip } from '../tooltip/CustomTooltip';

export interface ExportButtonProps {
    labelId?: string;
    withTooltip?: boolean;
    disabled?: boolean;
    onClick?: () => void;
    isDownloadLoading?: boolean; // used mostly for previous Edge versions where download from backend file takes some time to begin
    isDownloadSuccessful?: boolean;
    variant?: ButtonProps['variant'];
}

export function ExportCsvButton({
    labelId = 'MuiVirtualizedTable/exportCSV',
    withTooltip = false,
    onClick,
    disabled = false,
    isDownloadLoading: isCsvLoading = false,
    isDownloadSuccessful = false,
    variant = 'outlined',
}: Readonly<ExportButtonProps>) {
    const icon = isDownloadSuccessful ? <CheckIcon /> : <GetAppIcon />;

    if (!withTooltip) {
        return (
            <Button
                variant={variant}
                disabled={disabled}
                onClick={onClick}
                endIcon={icon}
                loading={isCsvLoading}
                loadingPosition="end"
            >
                <FormattedMessage id={labelId} />
            </Button>
        );
    }

    return (
        <CustomTooltip title={<FormattedMessage id={labelId} />}>
            <span>
                <IconButton disabled={disabled} loading={isCsvLoading} aria-label="exportCSVButton" onClick={onClick}>
                    {icon}
                </IconButton>
            </span>
        </CustomTooltip>
    );
}
