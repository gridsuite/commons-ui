/**
 * Copyright (c) 2025, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { type ReactNode } from 'react';
import { Menu } from '@base-ui/react/menu';
import { CSSObject, Paper, styled, type Theme } from '@mui/material';
import type { SxStyle } from '../../../../utils/styles';

const StyledPositioner = styled(Menu.Positioner)(({ theme }) => ({
    zIndex: theme.zIndex.modal,
    outline: 0,
}));

const StyledPopup = styled(Menu.Popup)(({ theme }) => ({
    ...theme.typography.body1,
    boxSizing: 'border-box',
    maxHeight: 'var(--available-height)',
    minWidth: 16,
    overflowY: 'auto',
    paddingBlock: theme.spacing(1),
    outline: 0,
}));

export const baseUiItemStyle = ({ theme }: { theme: Theme }): CSSObject => ({
    ...theme.typography.body1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    boxSizing: 'border-box' as const,
    width: '100%',
    padding: theme.spacing(0.75, 2),
    margin: 0,
    border: 0,
    background: 'none',
    color: 'inherit',
    textAlign: 'left' as const,
    textDecoration: 'none',
    whiteSpace: 'nowrap' as const,
    cursor: 'pointer',
    outline: 0,
    userSelect: 'none' as const,
    transition: 'all 300ms ease',
    '&:hover, &[data-highlighted], &[data-popup-open]': {
        backgroundColor: (theme.vars ?? theme).palette.action.hover,
        color: (theme.vars ?? theme).palette.primary.main,
    },
    '&[data-disabled], &:disabled': {
        opacity: (theme.vars ?? theme).palette.action.disabledOpacity,
        pointerEvents: 'none' as const,
    },
});

const baseUiNestedItemStyle = ({ theme }: { theme: Theme }): CSSObject => ({
    ...baseUiItemStyle({ theme }),
    paddingRight: theme.spacing(0.5),
});

export const BaseUiMenuItem = styled(Menu.Item)(baseUiItemStyle);

export const BaseUiSubmenuTrigger = styled(Menu.SubmenuTrigger)(baseUiNestedItemStyle);
export const BaseUiMenuTrigger = styled(Menu.Trigger)(baseUiNestedItemStyle);

export type CustomMenuAnchor = Element | { getBoundingClientRect: () => DOMRect };

interface CustomMenuPopupProps {
    children?: ReactNode;
    anchor?: CustomMenuAnchor | null;
    side?: 'top' | 'right' | 'bottom' | 'left';
    align?: 'start' | 'center' | 'end';
    alignOffset?: number;
    sx?: SxStyle;
}

export function CustomMenuPopup({
    children,
    anchor,
    side = 'bottom',
    align = 'start',
    alignOffset,
    sx,
}: Readonly<CustomMenuPopupProps>) {
    return (
        <Menu.Portal>
            <StyledPositioner
                anchor={anchor}
                side={side}
                align={align}
                alignOffset={alignOffset}
                collisionAvoidance={{
                    // a side submenu flips to the opposite side when it does not fit, otherwise it would overlap its parent
                    side: side === 'left' || side === 'right' ? 'flip' : 'shift',
                    align: 'shift',
                    fallbackAxisSide: 'none',
                }}
            >
                <StyledPopup render={<Paper elevation={8} /* as standard ground color Mui */ />} sx={sx}>
                    {children}
                </StyledPopup>
            </StyledPositioner>
        </Menu.Portal>
    );
}
