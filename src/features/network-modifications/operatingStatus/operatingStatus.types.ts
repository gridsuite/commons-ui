/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { ModificationType } from '../../../utils';

// Note: ENERGISE_END_ONE and ENERGISE_END_TWO are not supported by the Form for now, so they are not included in this enum
export enum OperatingStatusAction {
    LOCKOUT = 'LOCKOUT',
    TRIP = 'TRIP',
    SWITCH_ON = 'SWITCH_ON',
}

export interface OperatingStatusModificationDto {
    type: ModificationType.OPERATING_STATUS_MODIFICATION;
    equipmentId: string;
    action: OperatingStatusAction;
}
