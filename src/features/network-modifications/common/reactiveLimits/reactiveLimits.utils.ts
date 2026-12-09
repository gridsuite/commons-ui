/**
 * Copyright (c) 2023, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { InferType, number, object, string } from 'yup';
import {
    getReactiveCapabilityCurveValidationSchemaArray,
    getRowEmptyFormData,
} from './reactiveCapabilityCurve/reactiveCapability.utils';
import { ReactiveCapabilityCurvePoints } from './reactiveLimits.type';
import { FieldConstants, REACTIVE_LIMITS_MIN_MAX_INVALID } from '../../../../utils';

export const REACTIVE_LIMIT_TYPES = [
    { id: 'MINMAX', label: 'ReactiveLimitsKindMinMax' },
    { id: 'CURVE', label: 'ReactiveLimitsKindCurve' },
] as const;

export const getReactiveLimitsFormDataProps = ({
    reactiveCapabilityCurveChoice,
    minimumReactivePower,
    maximumReactivePower,
    reactiveCapabilityCurvePoints,
}: {
    reactiveCapabilityCurveChoice: string;
    minimumReactivePower?: number | null;
    maximumReactivePower?: number | null;
    reactiveCapabilityCurvePoints?: ReactiveCapabilityCurvePoints[] | null;
}) => ({
    [FieldConstants.REACTIVE_CAPABILITY_CURVE_CHOICE]: reactiveCapabilityCurveChoice,
    [FieldConstants.MINIMUM_REACTIVE_POWER]: minimumReactivePower ?? null,
    [FieldConstants.MAXIMUM_REACTIVE_POWER]: maximumReactivePower ?? null,
    [FieldConstants.REACTIVE_CAPABILITY_CURVE_TABLE]: reactiveCapabilityCurvePoints ?? [
        getRowEmptyFormData(),
        getRowEmptyFormData(),
    ],
});

export const getReactiveLimitsFormData = ({
    id = FieldConstants.REACTIVE_LIMITS,
    reactiveCapabilityCurveChoice,
    minimumReactivePower,
    maximumReactivePower,
    reactiveCapabilityCurvePoints,
}: {
    id?: string;
    reactiveCapabilityCurveChoice: string;
    minimumReactivePower?: number | null;
    maximumReactivePower?: number | null;
    reactiveCapabilityCurvePoints?: ReactiveCapabilityCurvePoints[] | null;
}) => ({
    [id]: getReactiveLimitsFormDataProps({
        reactiveCapabilityCurveChoice,
        minimumReactivePower,
        maximumReactivePower,
        reactiveCapabilityCurvePoints,
    }),
});

export const getReactiveLimitsEmptyFormDataProps = () => ({
    [FieldConstants.REACTIVE_CAPABILITY_CURVE_CHOICE]: 'MINMAX',
    [FieldConstants.MINIMUM_REACTIVE_POWER]: null,
    [FieldConstants.MAXIMUM_REACTIVE_POWER]: null,
    [FieldConstants.REACTIVE_CAPABILITY_CURVE_TABLE]: [getRowEmptyFormData(), getRowEmptyFormData()],
});

export const getReactiveLimitsEmptyFormData = (id = FieldConstants.REACTIVE_LIMITS) => ({
    [id]: getReactiveLimitsEmptyFormDataProps(),
});

export const getReactiveLimitsValidationSchema = (
    isEquipmentModification = false,
    positiveAndNegativePExist = false // if true, we check that Reactive Capability table have at least one row with negative P and one with positive one
) =>
    object().shape({
        [FieldConstants.REACTIVE_CAPABILITY_CURVE_CHOICE]: string().nullable().required(),
        [FieldConstants.MINIMUM_REACTIVE_POWER]: number()
            .nullable()
            // required when MINMAX is selected (creation); for equipment modification see the test below
            .when([FieldConstants.REACTIVE_CAPABILITY_CURVE_CHOICE], {
                is: (choice: string) => choice === 'MINMAX' && !isEquipmentModification,
                then: (schema) => schema.required('MinReactivePowerRequired'),
            })
            .test(
                'min-reactive-power-required-modification',
                'MinReactivePowerModificationRequired',
                function validateMinReactivePowerRequiredModification(value) {
                    const { reactiveCapabilityCurveChoice, maximumReactivePower } = this.parent;
                    return !(
                        isEquipmentModification &&
                        reactiveCapabilityCurveChoice === 'MINMAX' &&
                        maximumReactivePower != null &&
                        value == null
                    );
                }
            )
            .test('min-less-than-max', REACTIVE_LIMITS_MIN_MAX_INVALID, function checkMinLessThanMax(value) {
                const { reactiveCapabilityCurveChoice, maximumReactivePower } = this.parent;
                if (reactiveCapabilityCurveChoice === 'MINMAX' && value != null && maximumReactivePower != null) {
                    return value <= maximumReactivePower;
                }
                return true;
            }),
        [FieldConstants.MAXIMUM_REACTIVE_POWER]: number()
            .nullable()
            // required when MINMAX is selected (creation); for equipment modification see the test below
            .when([FieldConstants.REACTIVE_CAPABILITY_CURVE_CHOICE], {
                is: (choice: string) => choice === 'MINMAX' && !isEquipmentModification,
                then: (schema) => schema.required('MaxReactivePowerRequired'),
            })
            .test(
                'max-reactive-power-required-modification',
                'MaxReactivePowerModificationRequired',
                function validateMaxReactivePowerRequiredModification(value) {
                    const { reactiveCapabilityCurveChoice, minimumReactivePower } = this.parent;
                    return !(
                        isEquipmentModification &&
                        reactiveCapabilityCurveChoice === 'MINMAX' &&
                        minimumReactivePower != null &&
                        value == null
                    );
                }
            )
            .test('max-greater-than-min', REACTIVE_LIMITS_MIN_MAX_INVALID, function checkMaxGreaterThanMin(value) {
                const { reactiveCapabilityCurveChoice, minimumReactivePower } = this.parent;
                if (reactiveCapabilityCurveChoice === 'MINMAX' && value != null && minimumReactivePower != null) {
                    return value >= minimumReactivePower;
                }
                return true;
            }),
        [FieldConstants.REACTIVE_CAPABILITY_CURVE_TABLE]: getReactiveCapabilityCurveValidationSchemaArray(
            positiveAndNegativePExist,
            isEquipmentModification
        ),
    });

export type ReactiveLimitsFormData = InferType<ReturnType<typeof getReactiveLimitsValidationSchema>>;

export const getReactiveLimitsSchema = (
    isEquipmentModification = false,
    positiveAndNegativePExist = false,
    id = FieldConstants.REACTIVE_LIMITS
) => ({
    [id]: getReactiveLimitsValidationSchema(isEquipmentModification, positiveAndNegativePExist),
});
