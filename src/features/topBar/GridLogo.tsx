/**
 * Copyright (c) 2023, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Box, Theme, Typography, useMediaQuery } from '@mui/material';
import { BrokenImage } from '@mui/icons-material';
import { ReactNode, useMemo } from 'react';
import { mergeSx, type SxStyle, type MuiStyles } from '../../utils/styles';
import { EnvironmentChip } from '../side-bar/EnvironmentChip';

// Logo size constants
const LOGO_FALLBACK_SIZE = 32; //SVGs without intrinsic dimensions
const LOGO_HEIGHT_DENSE = 26;

const getStyles = (dense: boolean = false) => {
    return {
        container: {
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
        },
        // the environment chip is absolutely positioned and overflows the container: reserve its space
        environmentSpacing: {
            marginRight: { xs: 2, lg: 3.5 },
        },
        logo: {
            position: 'relative',
            display: 'inline-flex',
            flexShrink: 0,
            // the logo can be narrower than the chip: don't let it truncate the label, and place it on the top right corner
            '& > .MuiChip-root': {
                width: 'max-content',
                maxWidth: 'none',
                left: '50%',
                right: 'auto',
                transform: 'translateY(-58%)',
            },
            ...(dense
                ? { '& > svg': { width: 'auto', height: LOGO_HEIGHT_DENSE } }
                : { '& > svg:not([width])': { width: LOGO_FALLBACK_SIZE, height: LOGO_FALLBACK_SIZE } }),
        },
        title: (theme) => ({
            marginLeft: theme.spacing(dense ? 0.5 : 1),
            display: { xs: 'none', lg: 'block' },
            ...(dense && {
                fontSize: 18,
            }),
        }),
        clickable: {
            cursor: 'pointer',
        },
    } as const satisfies MuiStyles;
};

export interface GridLogoProps extends Omit<LogoTextProps, 'style'> {
    appLogo: ReactNode;
    dense?: boolean;
    environment: string;
}

export function LogoText({ appName, appColor, style, onClick, dense = false }: Readonly<Partial<LogoTextProps>>) {
    const styles = useMemo(() => getStyles(dense), [dense]);
    return (
        <Typography sx={mergeSx(style, onClick && styles.clickable)} onClick={onClick}>
            <span style={{ fontWeight: 'bold' }}>Grid</span>
            <span style={{ color: appColor }}>{appName}</span>
        </Typography>
    );
}

export function GridLogo({
    appLogo,
    appName,
    appColor,
    onClick,
    environment,
    dense = false,
}: Readonly<Partial<GridLogoProps> & Pick<GridLogoProps, 'environment'>>) {
    const styles = useMemo(() => getStyles(dense), [dense]);
    const isLargeScreen = useMediaQuery((theme: Theme) => theme.breakpoints.up('lg'));

    return (
        <Box
            sx={mergeSx(
                styles.container,
                environment ? styles.environmentSpacing : undefined,
                onClick && styles.clickable
            )}
            onClick={onClick}
        >
            <Box sx={styles.logo}>
                {appLogo || <BrokenImage />}
                {!isLargeScreen && <EnvironmentChip environment={environment} variant="minimized" />}
            </Box>
            <LogoText appName={appName} appColor={appColor} style={styles.title} dense={dense} />
            {isLargeScreen && <EnvironmentChip environment={environment} variant="expanded" />}
        </Box>
    );
}

export interface LogoTextProps {
    appName: string;
    appColor: string;
    style: SxStyle;
    onClick: () => void;
    dense?: boolean;
}
