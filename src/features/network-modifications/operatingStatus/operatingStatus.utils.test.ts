/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { FieldConstants, ModificationType } from '../../../utils';
import {
    emptyOperatingStatusFormData,
    operatingStatusDtoToForm,
    operatingStatusFormSchema,
    operatingStatusFormToDto,
} from './operatingStatus.utils';
import { OperatingStatusAction, OperatingStatusModificationDto } from './operatingStatus.types';

const equipmentId = 'equipment-id';

describe('operating status form', () => {
    it.each(Object.values(OperatingStatusAction))('accepts a valid form with action %s', async (action) => {
        await expect(
            operatingStatusFormSchema.isValid({
                [FieldConstants.EQUIPMENT_ID]: equipmentId,
                [FieldConstants.OPERATING_STATUS_ACTION]: action,
            })
        ).resolves.toBe(true);
    });

    it('rejects a missing equipment ID', async () => {
        await expect(
            operatingStatusFormSchema.isValid({
                [FieldConstants.EQUIPMENT_ID]: '',
                [FieldConstants.OPERATING_STATUS_ACTION]: OperatingStatusAction.TRIP,
            })
        ).resolves.toBe(false);
    });

    it('accepts a non-UUID equipment ID', async () => {
        await expect(
            operatingStatusFormSchema.isValid({
                [FieldConstants.EQUIPMENT_ID]: 'not-a-uuid',
                [FieldConstants.OPERATING_STATUS_ACTION]: OperatingStatusAction.TRIP,
            })
        ).resolves.toBe(true);
    });

    it('rejects a missing or unsupported action', async () => {
        await expect(
            operatingStatusFormSchema.isValid({
                [FieldConstants.EQUIPMENT_ID]: equipmentId,
                [FieldConstants.OPERATING_STATUS_ACTION]: null,
            })
        ).resolves.toBe(false);
        await expect(
            operatingStatusFormSchema.isValid({
                [FieldConstants.EQUIPMENT_ID]: equipmentId,
                [FieldConstants.OPERATING_STATUS_ACTION]: 'ENERGISE_END_ONE',
            })
        ).resolves.toBe(false);
    });

    it('maps a DTO to form data', () => {
        const dto: OperatingStatusModificationDto = {
            type: ModificationType.OPERATING_STATUS_MODIFICATION,
            equipmentId,
            action: OperatingStatusAction.SWITCH_ON,
        };

        expect(operatingStatusDtoToForm(dto)).toEqual({
            [FieldConstants.EQUIPMENT_ID]: equipmentId,
            [FieldConstants.OPERATING_STATUS_ACTION]: OperatingStatusAction.SWITCH_ON,
        });
    });

    it('maps form data to an operating status DTO', () => {
        expect(
            operatingStatusFormToDto({
                [FieldConstants.EQUIPMENT_ID]: equipmentId,
                [FieldConstants.OPERATING_STATUS_ACTION]: OperatingStatusAction.LOCKOUT,
            })
        ).toEqual({
            type: ModificationType.OPERATING_STATUS_MODIFICATION,
            equipmentId,
            action: OperatingStatusAction.LOCKOUT,
        });
    });

    it('initializes with empty required fields', () => {
        expect(emptyOperatingStatusFormData).toEqual({
            [FieldConstants.EQUIPMENT_ID]: '',
            [FieldConstants.OPERATING_STATUS_ACTION]: null,
        });
    });
});
