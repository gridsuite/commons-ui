/**
 * Copyright (c) 2024, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import React, { useMemo } from 'react';
import { Grid, IconButton, InputAdornment, Stack, SxProps, TextField, Theme } from '@mui/material';
import { Clear as ClearIcon } from '@mui/icons-material';
import { useIntl } from 'react-intl';
import { mergeSx, MuiStyles } from '../../../../utils';
import { DisplayRounding } from '../display-rounding';
import { FilterDataTypes } from '../custom-aggrid-types';

const styles = {
    input: {
        minWidth: '250px',
        maxWidth: '40%',
    },
    noArrows: {
        '& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button': {
            display: 'none',
        },
        '& input[type=number]': {
            MozAppearance: 'textfield',
        },
    },
} as const satisfies MuiStyles;

interface CustomAggridTextFilterProps {
    value: unknown;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onClear?: () => void;
    isNumberInput: boolean;
    decimalAfterDot: number;
    placeholder?: string;
    sx?: SxProps<Theme>;
}

export function CustomAggridTextFilter({
    value,
    onChange,
    onClear,
    isNumberInput,
    decimalAfterDot = 0,
    sx,
    placeholder,
}: CustomAggridTextFilterProps) {
    const intl = useIntl();

    const isRoundingDisplayed = useMemo(() => !!(isNumberInput && value), [isNumberInput, value]);

    return (
        <Stack
            sx={{
                gap: 0.2,
            }}
        >
            <Grid>
                <TextField
                    size="small"
                    fullWidth
                    value={value || ''}
                    onChange={onChange}
                    placeholder={placeholder ?? intl.formatMessage({ id: 'filter.filterOoo' })}
                    sx={mergeSx(styles.input, isNumberInput ? styles.noArrows : undefined, sx)}
                    slotProps={{
                        input: {
                            endAdornment:
                                value && onClear ? (
                                    <InputAdornment position="end">
                                        <IconButton aria-label="clear filter" onClick={onClear} edge="end" size="small">
                                            <ClearIcon />
                                        </IconButton>
                                    </InputAdornment>
                                ) : null,
                        },

                        htmlInput: {
                            type: isNumberInput ? FilterDataTypes.NUMBER : FilterDataTypes.TEXT,
                        },
                    }}
                />
            </Grid>
            {isRoundingDisplayed && (
                <Grid>
                    <DisplayRounding decimalAfterDot={decimalAfterDot} />
                </Grid>
            )}
        </Stack>
    );
}
