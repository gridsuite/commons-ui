/**
 * Copyright (c) 2023, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { JSX } from 'react/jsx-runtime';

export interface MenuDefinitionSubItem {
    id: string;
    label: string;
    hide?: boolean;
    action: () => JSX.Element;
}

interface MenuDefinitionBase {
    id: string;
    label: string;
    hide?: boolean;
}

export interface MenuDefinitionWithSubItem extends MenuDefinitionBase {
    subItems: MenuDefinitionSubItem[];
}

export interface MenuDefinitionWithoutSubItem extends MenuDefinitionBase {
    action?: () => JSX.Element;
}

export type MenuDefinition = MenuDefinitionWithSubItem | MenuDefinitionWithoutSubItem;

export interface MenuSection {
    id: string;
    label?: string;
    items: MenuDefinition[];
}
