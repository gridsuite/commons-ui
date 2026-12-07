/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * SPDX-License-Identifier: MPL-2.0
 */

import { boolean, InferType, mixed, object } from 'yup';
import { DeepNullable, FieldConstants } from '../../../../../utils';
import { VoltageLevelInvalidityType } from './voltageLevelInvalidity.types';

export const VOLTAGE_LEVEL_INVALIDITY_TYPES = [
    { id: VoltageLevelInvalidityType.ERRONEOUS_TOPOLOGY_PV, label: 'VoltageLevelInvalidityErroneousTopologyPv' },
    { id: VoltageLevelInvalidityType.ERRONEOUS_TOPOLOGY_PQ, label: 'VoltageLevelInvalidityErroneousTopologyPq' },
    { id: VoltageLevelInvalidityType.NOT_FULLY_DESCRIBED, label: 'VoltageLevelInvalidityNotFullyDescribed' },
];

export const DEFAULT_VOLTAGE_LEVEL_INVALIDITY_TYPE = VoltageLevelInvalidityType.ERRONEOUS_TOPOLOGY_PV;

export function getVoltageLevelInvalidityTypeLabel(invalidityType?: VoltageLevelInvalidityType) {
    return VOLTAGE_LEVEL_INVALIDITY_TYPES.find(({ id }) => id === invalidityType)?.label;
}

export const getVoltageLevelInvalidityValidationSchemaObject = () =>
    object().shape({
        [FieldConstants.INVALIDITY_ON]: boolean().nullable(),
        [FieldConstants.INVALIDITY_TYPE]: mixed<VoltageLevelInvalidityType>()
            .oneOf(Object.values(VoltageLevelInvalidityType))
            .nullable()
            .when([FieldConstants.INVALIDITY_ON], {
                is: true,
                then: (schema) => schema.required(),
            }),
    });

type VoltageLevelInvalidityFormData = InferType<ReturnType<typeof getVoltageLevelInvalidityValidationSchemaObject>>;

export const voltageLevelInvalidityEmptyFormData: DeepNullable<VoltageLevelInvalidityFormData> = {
    [FieldConstants.INVALIDITY_ON]: null,
    [FieldConstants.INVALIDITY_TYPE]: null,
};
