/**
 * Copyright (c) 2025, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import type { MouseEventHandler, PropsWithChildren, ReactNode } from 'react';
import { Menu } from '@base-ui/react/menu';
import { ArrowRight } from '@mui/icons-material';
import { Box, MenuItem, type MenuItemProps, Stack } from '@mui/material';
import { mergeSx, type MuiStyles, type SxStyle } from '../../../utils/styles';
import { BaseUiMenuItem, BaseUiSubmenuTrigger, CustomMenuPopup, useIsInBaseUiMenu } from './custom-menu';

const styles = {
    highlightedLine: {
        transition: 'all 300ms ease',
        '&:hover, &[data-highlighted], &[data-popup-open]': {
            backgroundColor: 'action.hover',
            color: 'primary.main',
        },
    },
} as const satisfies MuiStyles;

interface CustomNestedMenuItemProps extends PropsWithChildren {
    label?: string;
    renderLabel?: () => ReactNode;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    disabled?: boolean;
    className?: string;
    sx?: SxStyle;
}

export function CustomNestedMenuItem({
    label,
    renderLabel,
    leftIcon,
    rightIcon,
    disabled,
    className,
    sx,
    children,
}: Readonly<CustomNestedMenuItemProps>) {
    const isNested = useIsInBaseUiMenu();

    const content = (
        <Stack direction="row" sx={{ alignItems: 'center', columnGap: 1, flex: 1 }}>
            {leftIcon}
            <Box sx={{ flexGrow: 1 }}>{renderLabel ? renderLabel() : label}</Box>
            {rightIcon ?? <ArrowRight />}
        </Stack>
    );
    const popup = (
        <CustomMenuPopup side="right" align="start" alignOffset={-8}>
            {children}
        </CustomMenuPopup>
    );

    if (isNested) {
        return (
            <Menu.SubmenuRoot>
                <BaseUiSubmenuTrigger
                    disabled={disabled}
                    className={className}
                    sx={mergeSx(styles.highlightedLine, sx)}
                >
                    {content}
                </BaseUiSubmenuTrigger>
                {popup}
            </Menu.SubmenuRoot>
        );
    }

    return (
        <Menu.Root modal={false}>
            <Menu.Trigger
                openOnHover
                delay={0}
                disabled={disabled}
                className={className}
                render={<MenuItem component="button" sx={mergeSx(styles.highlightedLine, sx)} />}
            >
                {content}
            </Menu.Trigger>
            <CustomMenuPopup side="bottom" align="start">
                {children}
            </CustomMenuPopup>
        </Menu.Root>
    );
}

export interface CustomMenuItemProps extends Omit<MenuItemProps, 'onClick'> {
    onClick?: MouseEventHandler<HTMLElement>;
    closeOnClick?: boolean;
}

export function CustomMenuItem({ sx, closeOnClick, children, onClick, ...other }: Readonly<CustomMenuItemProps>) {
    const isInBaseUiMenu = useIsInBaseUiMenu();

    if (isInBaseUiMenu) {
        return (
            <BaseUiMenuItem
                className={other.className}
                closeOnClick={closeOnClick}
                disabled={other.disabled}
                id={other.id}
                onClick={onClick}
                title={other.title}
                sx={mergeSx(styles.highlightedLine, sx)}
            >
                {children}
            </BaseUiMenuItem>
        );
    }

    return (
        <MenuItem {...other} onClick={onClick} sx={mergeSx(styles.highlightedLine, sx)}>
            {children}
        </MenuItem>
    );
}
