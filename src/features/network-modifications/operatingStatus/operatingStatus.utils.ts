/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { InferType, object, string } from 'yup';
import { DeepNullable, FieldConstants, ModificationType } from '../../../utils';
import { OperatingStatusAction, OperatingStatusModificationDto } from './operatingStatus.types';

export const OPERATING_STATUS_ACTION_OPTIONS = [
    { id: OperatingStatusAction.LOCKOUT, label: 'OperatingStatusActionLockout' },
    { id: OperatingStatusAction.TRIP, label: 'OperatingStatusActionTrip' },
    { id: OperatingStatusAction.SWITCH_ON, label: 'OperatingStatusActionSwitchOn' },
];

export const operatingStatusFormSchema = object()
    .shape({
        [FieldConstants.EQUIPMENT_ID]: string().required(),
        [FieldConstants.OPERATING_STATUS_ACTION]: string().oneOf(Object.values(OperatingStatusAction)).required(),
    })
    .required();

export type OperatingStatusFormData = InferType<typeof operatingStatusFormSchema>;

export const emptyOperatingStatusFormData: DeepNullable<OperatingStatusFormData> = {
    [FieldConstants.EQUIPMENT_ID]: '',
    [FieldConstants.OPERATING_STATUS_ACTION]: null,
};

export const operatingStatusDtoToForm = (dto: OperatingStatusModificationDto): OperatingStatusFormData => ({
    [FieldConstants.EQUIPMENT_ID]: dto.equipmentId,
    [FieldConstants.OPERATING_STATUS_ACTION]: dto.action,
});

export const operatingStatusFormToDto = (formData: OperatingStatusFormData): OperatingStatusModificationDto => ({
    type: ModificationType.OPERATING_STATUS_MODIFICATION,
    equipmentId: formData[FieldConstants.EQUIPMENT_ID],
    action: formData[FieldConstants.OPERATING_STATUS_ACTION],
});
