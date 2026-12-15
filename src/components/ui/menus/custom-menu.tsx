/**
 * Copyright (c) 2025, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { createContext, type ReactNode, useContext } from 'react';
import { Menu } from '@base-ui/react/menu';
import { styled, type Theme } from '@mui/material';
import type { SxStyle } from '../../../utils/styles';

const BaseUiMenuContext = createContext(false);

export const useIsInBaseUiMenu = () => useContext(BaseUiMenuContext);

const StyledPositioner = styled(Menu.Positioner)(({ theme }) => ({
    zIndex: theme.zIndex.modal,
    outline: 0,
}));

const StyledPopup = styled(Menu.Popup)(({ theme }) => ({
    ...theme.typography.body1,
    backgroundColor: (theme.vars ?? theme).palette.background.paper,
    backgroundImage: 'var(--Paper-overlay)',
    color: (theme.vars ?? theme).palette.text.primary,
    borderRadius: (theme.vars ?? theme).shape.borderRadius,
    boxShadow: (theme.vars ?? theme).shadows[8],
    boxSizing: 'border-box',
    maxHeight: 'var(--available-height)',
    minWidth: 16,
    overflowY: 'auto',
    paddingBlock: theme.spacing(1),
    outline: 0,
}));

// MUI's MenuItem needs an internal MenuListContext that only exists inside a MUI Menu, so Base UI popups use their own items
const baseUiItemStyle = ({ theme }: { theme: Theme }) => ({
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
    '&[data-disabled]': {
        opacity: (theme.vars ?? theme).palette.action.disabledOpacity,
        pointerEvents: 'none' as const,
    },
});

export const BaseUiMenuItem = styled(Menu.Item)(baseUiItemStyle);

export const BaseUiSubmenuTrigger = styled(Menu.SubmenuTrigger)(baseUiItemStyle);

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
                <StyledPopup sx={sx}>
                    <BaseUiMenuContext.Provider value>{children}</BaseUiMenuContext.Provider>
                </StyledPopup>
            </StyledPositioner>
        </Menu.Portal>
    );
}

export type BaseUiMenuCloseReason =
    'backdropClick' | 'escapeKeyDown' | 'focusOut' | 'itemPress' | 'closePress' | 'other';

export interface BaseUiMenuProps {
    open: boolean;
    onClose?: (event: Event, reason: BaseUiMenuCloseReason) => void;
    anchorEl?: Element | null;
    anchorPosition?: { top: number; left: number };
    anchorReference?: 'anchorEl' | 'anchorPosition' | 'none';
    sx?: SxStyle;
    children?: ReactNode;
}

export function BaseUiMenu({
    open,
    onClose,
    anchorEl,
    anchorPosition,
    anchorReference = 'anchorEl',
    sx,
    children,
}: Readonly<BaseUiMenuProps>) {
    let anchor: CustomMenuAnchor | null = null;

    switch (anchorReference) {
        case 'anchorPosition':
            if (anchorPosition) {
                const { top, left } = anchorPosition;

                anchor = {
                    getBoundingClientRect: () =>
                        DOMRect.fromRect({
                            x: left,
                            y: top,
                            width: 0,
                            height: 0,
                        }),
                };
            }
            break;
        case 'none':
            anchor = {
                getBoundingClientRect: () => DOMRect.fromRect({ x: 0, y: 0, width: 0, height: 0 }),
            };
            break;
        case 'anchorEl':
        default:
            anchor = anchorEl ?? null;
            break;
    }

    return (
        <Menu.Root
            open={open}
            onOpenChange={(isOpen, eventDetails) => {
                if (isOpen) return;

                const reasonMap: Record<string, BaseUiMenuCloseReason> = {
                    'outside-press': 'backdropClick',
                    'escape-key': 'escapeKeyDown',
                    'focus-out': 'focusOut',
                    'item-press': 'itemPress',
                    'close-press': 'closePress',
                };

                onClose?.(eventDetails.event, reasonMap[eventDetails.reason] ?? 'other');
            }}
        >
            <CustomMenuPopup anchor={anchor} side="bottom" align="start" sx={sx}>
                {children}
            </CustomMenuPopup>
        </Menu.Root>
    );
}
