/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { type PropsWithChildren, type ReactNode } from 'react';
import { Menu } from '@base-ui/react/menu';
import { Button, Stack, styled } from '@mui/material';
import { baseUiItemStyle, BaseUiMenuTrigger, CustomMenuPopup } from './base-ui-common';
import type { SxStyle } from '../../../../utils';
import { NestedMenuItemContent } from './nested-menu-item-content';

type MenubarProps = PropsWithChildren & {
    direction?: 'row' | 'column';
};

/** Root menubar, its children can be BaseUiMenubar or MenuRootButton */
export function Menubar({ children, direction = 'column' }: Readonly<MenubarProps>) {
    return <Stack direction={direction}>{children}</Stack>;
}

type BaseUiMenubarProps = PropsWithChildren & {
    label?: string;
    leftIcon?: ReactNode;
    disabled?: boolean;
    side?: 'left' | 'right' | 'bottom' | 'top';
    align?: 'center' | 'end' | 'start';
    sx?: SxStyle;
};

/** Top-level menubar entries with popup, its children can be CustomMenuItem or CustomNestedMenuItem */
export function BaseUiMenubar({
    label,
    leftIcon,
    disabled,
    side = 'right',
    align = 'start',
    sx,
    children,
}: Readonly<BaseUiMenubarProps>) {
    return (
        <Menu.Root modal={false}>
            <BaseUiMenuTrigger openOnHover delay={0} disabled={disabled} sx={sx}>
                <NestedMenuItemContent label={label} leftIcon={leftIcon} />
            </BaseUiMenuTrigger>
            <CustomMenuPopup side={side} align={align}>
                {children}
            </CustomMenuPopup>
        </Menu.Root>
    );
}
/** Top-level menubar action without popup */
export const MenuRootButton = styled(Button)(baseUiItemStyle);
