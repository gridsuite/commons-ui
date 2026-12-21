/**
 * Copyright (c) 2025, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { useIntl } from 'react-intl';
import { FormHelperText, Stack, Typography } from '@mui/material';
import { InfoOutlined, WarningAmberRounded } from '@mui/icons-material';
import { CustomTooltip } from '../../../ui/tooltip/CustomTooltip';
import { Input, isTechnicalExtremeValue } from '../../../../utils';

export interface HelperPreviousValueProps {
    previousValue?: Input;
    isNodeBuilt?: boolean;
    disabledTooltip?: boolean;
    adornmentText?: string;
}

export function HelperPreviousValue({
    previousValue,
    isNodeBuilt,
    disabledTooltip,
    adornmentText,
}: Readonly<HelperPreviousValueProps>) {
    const intl = useIntl();

    // this is not a real TS check as (previousValue === undefined)
    // but prevent some bypassed TS checks from a parent which possibly sends null
    if (
        (!previousValue && previousValue !== 0) ||
        Number.isNaN(previousValue) ||
        previousValue === 'NaN' /* TODO to remove when network-map-server never return string 'NaN' */ ||
        isTechnicalExtremeValue(previousValue)
    ) {
        return undefined;
    }

    return (
        <FormHelperText component="div" error={false} sx={{ marginLeft: 0 }}>
            {!disabledTooltip ? (
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <CustomTooltip
                        title={intl.formatMessage({ id: isNodeBuilt ? 'builtNodeTooltip' : 'notBuiltNodeTooltip' })}
                        slotProps={{
                            popper: {
                                modifiers: [
                                    {
                                        name: 'offset',
                                        options: {
                                            offset: [0, -10],
                                        },
                                    },
                                ],
                            },
                        }}
                    >
                        {isNodeBuilt ? (
                            <InfoOutlined color="info" fontSize="small" />
                        ) : (
                            <WarningAmberRounded color="warning" fontSize="small" />
                        )}
                    </CustomTooltip>
                    <Typography
                        noWrap
                        align="center"
                        sx={{
                            fontSize: 11,
                        }}
                    >
                        {previousValue + (adornmentText ? ` ${adornmentText}` : '')}
                    </Typography>
                </Stack>
            ) : (
                previousValue + (adornmentText ? ` ${adornmentText}` : '')
            )}
        </FormHelperText>
    );
}
