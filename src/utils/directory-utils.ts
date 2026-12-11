/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { ItemSelectionForCopy, PermissionType } from './types';

export const NO_ITEM_SELECTION_FOR_COPY: ItemSelectionForCopy = {
    sourceItemUuid: null,
    nameItem: null,
    descriptionItem: null,
    parentDirectoryUuid: null,
    typeItem: null,
    specificTypeItem: null,
};

/**
 * Checks if the given permission level meets or exceeds the required permission
 * Note: the implementation is copied from the backend directory-server#PermissionService
 */
export function hasPermissionLevel(actualLevel: PermissionType | null, requiredLevel: PermissionType): boolean {
    if (actualLevel === null) {
        return false;
    }

    switch (requiredLevel) {
        case PermissionType.READ:
            return (
                actualLevel === PermissionType.READ ||
                actualLevel === PermissionType.WRITE ||
                actualLevel === PermissionType.MANAGE
            );
        case PermissionType.WRITE:
            return actualLevel === PermissionType.WRITE || actualLevel === PermissionType.MANAGE;
        case PermissionType.MANAGE:
            return actualLevel === PermissionType.MANAGE;
        default:
            return false;
    }
}
