/**
 * Copyright (c) 2023, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Box, Theme, Typography, useMediaQuery } from '@mui/material';
import { BrokenImage } from '@mui/icons-material';
import { ReactNode, useEffect, useMemo, useState } from 'react';
import { mergeSx, type SxStyle, type MuiStyles } from '../../utils/styles';
import { Environment, fetchEnv } from '../../services';
import { EnvironmentChip } from '../side-bar/EnvironmentChip';

// mockup frame of the app logos
const LOGO_SIZE = 38;
const LOGO_SIZE_DENSE = 32;
// width of the visible drawing in the top bar
const TOP_BAR_LOGO_WIDTH = 32;
const TOP_BAR_LOGO_WIDTH_DENSE = 26;
// the logo files have a transparent margin: their drawing is 25.12px wide inside the 38px frame
const FRAME_TO_DRAWING_RATIO = 38 / 25.12;

const getStyles = (dense: boolean = false, inTopBar: boolean = false) => {
    const sideBarSize = dense ? LOGO_SIZE_DENSE : LOGO_SIZE;
    const topBarWidth = dense ? TOP_BAR_LOGO_WIDTH_DENSE : TOP_BAR_LOGO_WIDTH;
    const frameSize = inTopBar ? topBarWidth * FRAME_TO_DRAWING_RATIO : sideBarSize;
    return {
        container: {
            display: 'flex',
            alignItems: 'center',
        },
        logo: {
            position: 'relative',
            display: 'flex',
            flexShrink: 0,
            justifyContent: 'center',
            width: inTopBar ? topBarWidth : frameSize,
            height: frameSize,
            '& > svg': {
                flexShrink: 0,
                width: frameSize,
                height: frameSize,
            },
        },
        topBarChip: {
            top: 1,
            right: -6,
        },
        titleAnchor: {
            position: 'relative',
        },
        title: inTopBar ? { marginLeft: dense ? 0.5 : 1, fontSize: dense ? 18 : 16 } : { fontSize: dense ? 16 : 18 },
        clickable: {
            cursor: 'pointer',
        },
    } as const satisfies MuiStyles;
};

export interface GridLogoProps extends Omit<LogoTextProps, 'style'> {
    appLogo: ReactNode;
    dense?: boolean;
    // true: logo + title, false: logo only; defaults to the 'lg' breakpoint
    expanded?: boolean;
    inTopBar?: boolean;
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
    expanded,
    dense = false,
    inTopBar = false,
}: Readonly<Partial<GridLogoProps>>) {
    const styles = useMemo(() => getStyles(dense, inTopBar), [dense, inTopBar]);
    const isLargeScreen = useMediaQuery((theme: Theme) => theme.breakpoints.up('lg'));
    const isExpanded = expanded ?? isLargeScreen;
    const [environment, setEnvironment] = useState<Environment | ''>('');

    useEffect(() => {
        let cancelled = false;
        fetchEnv()
            .then((env) => !cancelled && setEnvironment(env?.environment ?? 'DEV'))
            .catch(() => {});
        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <Box sx={mergeSx(styles.container, onClick && styles.clickable)} onClick={onClick}>
            <Box sx={styles.logo}>
                {appLogo || <BrokenImage />}
                {!isExpanded && (
                    <EnvironmentChip
                        environment={environment}
                        variant="minimized"
                        dense={dense}
                        style={inTopBar ? styles.topBarChip : undefined}
                    />
                )}
            </Box>
            {isExpanded && (
                <Box sx={styles.titleAnchor}>
                    <LogoText appName={appName} appColor={appColor} style={styles.title} dense={dense} />
                    <EnvironmentChip environment={environment} variant="expanded" dense={dense} />
                </Box>
            )}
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
