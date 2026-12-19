/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { ReactNode, useMemo } from 'react';
import { Menu } from '@base-ui/react/menu';
import { SxStyle } from '../../../../utils';
import { CustomMenuAnchor, CustomMenuPopup } from './base-ui-common';

export interface BaseUiMenuProps {
    open: boolean;
    onClose?: (event: Event) => void;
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
    const top = anchorPosition?.top;
    const left = anchorPosition?.left;

    const anchor = useMemo<CustomMenuAnchor | null>(() => {
        switch (anchorReference) {
            case 'anchorPosition':
                return top !== undefined && left !== undefined
                    ? {
                          getBoundingClientRect: () =>
                              DOMRect.fromRect({
                                  x: left,
                                  y: top,
                                  width: 0,
                                  height: 0,
                              }),
                      }
                    : null;
            case 'none':
                return { getBoundingClientRect: () => DOMRect.fromRect({ x: 0, y: 0, width: 0, height: 0 }) };
            case 'anchorEl':
            default:
                return anchorEl ?? null;
        }
    }, [anchorReference, anchorEl, top, left]);

    return (
        <Menu.Root
            open={open}
            onOpenChange={(isOpen, eventDetails) => {
                if (isOpen) return;
                onClose?.(eventDetails.event);
            }}
        >
            <CustomMenuPopup anchor={anchor} side="bottom" align="start" sx={sx}>
                {children}
            </CustomMenuPopup>
        </Menu.Root>
    );
}
