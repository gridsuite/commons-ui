/**
 * Copyright (c) 2025, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import type { ComponentProps, PropsWithChildren } from 'react';
import { Menu } from '@base-ui/react/menu';
import { type SxStyle } from '../../../../utils/styles';
import { BaseUiMenuItem, BaseUiSubmenuTrigger, CustomMenuPopup } from './base-ui-common';
import { NestedMenuItemContent, NestedMenuItemContentProps } from './nested-menu-item-content';

interface CustomNestedMenuItemProps extends PropsWithChildren, NestedMenuItemContentProps {
    disabled?: boolean;
    className?: string;
    sx?: SxStyle;
}

export function CustomNestedMenuItem({
    disabled,
    className,
    sx,
    children,
    ...contentProps
}: Readonly<CustomNestedMenuItemProps>) {
    return (
        <Menu.SubmenuRoot>
            <BaseUiSubmenuTrigger disabled={disabled} className={className} sx={sx}>
                <NestedMenuItemContent {...contentProps} />
            </BaseUiSubmenuTrigger>
            <CustomMenuPopup side="right" align="start" alignOffset={-8}>
                {children}
            </CustomMenuPopup>
        </Menu.SubmenuRoot>
    );
}

export type CustomMenuItemProps = ComponentProps<typeof BaseUiMenuItem>;

export function CustomMenuItem(props: Readonly<CustomMenuItemProps>) {
    return <BaseUiMenuItem {...props} />;
}
