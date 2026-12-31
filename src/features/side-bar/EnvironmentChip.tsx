/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Chip } from '@mui/material';
import { Environment } from '../../services';
import { mergeSx, type SxStyle } from '../../utils/styles';

type EnvironmentChipVariant = 'minimized' | 'expanded';

interface EnvironmentChipProps {
    environment: string;
    variant: EnvironmentChipVariant;
    dense?: boolean;
    style?: SxStyle;
}

const envColors: Record<Environment, string> = {
    REC: '#304FFE',
    DEV: '#DD2C00',
    PRE: '#AA00FF',
    PRO: '#DD2C00',
    DCH: '#2E7D32',
};

const variantStyles: Record<EnvironmentChipVariant, SxStyle> = {
    minimized: {
        top: 0,
        right: 0,
        height: 10,
        fontSize: 6,
        '& .MuiChip-label': {
            paddingX: '4.5px',
        },
    },
    // above the end of the title, whatever the logo format
    expanded: {
        top: -5.5,
        left: '100%',
        height: 20,
        fontSize: 11,
        '& .MuiChip-label': {
            paddingX: '8px',
        },
    },
};

function isEnvironment(value: string): value is Environment {
    return value in envColors;
}

export function EnvironmentChip({ environment, variant, dense = false, style }: Readonly<EnvironmentChipProps>) {
    if (!isEnvironment(environment)) {
        return null;
    }

    return (
        <Chip
            label={environment}
            size="small"
            sx={mergeSx(
                {
                    position: 'absolute',
                    fontWeight: 600,
                    backgroundColor: envColors[environment],
                    color: '#ffffff',
                    ...(dense && { zoom: 32 / 38 }),
                    '& .MuiChip-label': {
                        paddingTop: '0.05em',
                    },
                },
                variantStyles[variant],
                style
            )}
        />
    );
}
