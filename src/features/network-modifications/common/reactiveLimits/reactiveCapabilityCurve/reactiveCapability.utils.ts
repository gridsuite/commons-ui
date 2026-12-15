/**
 * Copyright (c) 2023, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { array, number, ref, object, TestContext, ValidationError } from 'yup';
import { ReactiveCapabilityCurve } from '../reactiveLimits.type';
import { FieldConstants, toNumber, validateValueIsANumber, YUP_REQUIRED } from '../../../../../utils';
import type { GeneratorCreationFormData } from '../../../generator/creation/generatorCreation.utils';
import type { GeneratorCreationDto } from '../../../generator/creation/generatorCreation.types';
import type { GeneratorModificationDto } from '../../../generator/modification/generatorModification.types';
import type { ReactiveLimitsFormData } from '../reactiveLimits.utils';
import type { GeneratorModificationFormData } from '../../../generator/modification/generatorModification.utils';
import type { GeneratorFormInfos } from '../../../generator';

export const INSERT = 'INSERT';
export const REMOVE = 'REMOVE';

const getCreationRowSchema = (isRequired: boolean) => {
    const rowNumber = () =>
        isRequired ? number().nullable().required() : number().nullable().default(null);
    return object().shape({
        [FieldConstants.MAX_Q]: rowNumber(),
        [FieldConstants.MIN_Q]: rowNumber().max(
            ref(FieldConstants.MAX_Q),
            'ReactiveCapabilityCurveCreationErrorQminPQmaxPIncoherence'
        ),
        [FieldConstants.P]: rowNumber(),
    });
};

export const getRowEmptyFormData = () => ({
    [FieldConstants.P]: null,
    [FieldConstants.MAX_Q]: null,
    [FieldConstants.MIN_Q]: null,
});

function getNotNullPFromArray(values: ReactiveCapabilityCurve) {
    return values
        ?.map((element) => {
            const pValue = element[FieldConstants.P];

            // Note : conversion toNumber is necessary here to prevent corner cases like if
            // two values are "-0" and "0", which would be considered different by the Set below.
            return validateValueIsANumber(pValue) ? toNumber(pValue) : null;
        })
        .filter((p) => p !== null);
}

function checkAllPValuesAreUnique(values: ReactiveCapabilityCurve) {
    const validActivePowerValues = getNotNullPFromArray(values);
    const setOfPs = [...new Set(validActivePowerValues)];
    return setOfPs.length === validActivePowerValues?.length;
}

function checkAllPValuesBetweenMinMax(values: ReactiveCapabilityCurve) {
    const validActivePowerValues = getNotNullPFromArray(values);
    if (validActivePowerValues) {
        const minP = validActivePowerValues[0];
        const maxP = validActivePowerValues[validActivePowerValues.length - 1];
        return validActivePowerValues.every((p: number) => p >= minP && p <= maxP);
    }
    return undefined;
}

function hasAtLeastOneNegativeP(values: ReactiveCapabilityCurve) {
    return values?.some((value) => value.p && value.p < 0);
}

function hasAtLeastOnePositiveP(values: ReactiveCapabilityCurve) {
    return values?.some((value) => value.p && value.p >= 0);
}

function ifOneFieldThenAllFields(
    values: ReactiveCapabilityCurve,
    context: TestContext,
    isEquipmentModification: boolean
) {
    if (!values) {
        return true;
    }
    const hasAnyValue = values.some((v) => v.p != null || v.maxQ != null || v.minQ != null);
    if (isEquipmentModification && !hasAnyValue) {
        return true;
    }
    const errors: ValidationError[] = [];
    values.forEach((value, index) => {
        (['p', 'maxQ', 'minQ'] as const).forEach((field) => {
            if (value?.[field] == null) {
                errors.push(
                    context.createError({
                        path: `${FieldConstants.REACTIVE_LIMITS}.${FieldConstants.REACTIVE_CAPABILITY_CURVE_TABLE}[${index}].${field}`,
                        message: YUP_REQUIRED,
                    })
                );
            }
        });
    });

    return errors.length === 0 ? true : new ValidationError(errors);
}

export const getReactiveCapabilityCurveValidationSchemaArray = (
    positiveAndNegativePExist = false,
    isEquipmentModification = false
) =>
    array()
        .nullable()
        .when([FieldConstants.REACTIVE_CAPABILITY_CURVE_CHOICE], {
            is: 'CURVE',
            then: (schema) => {
                let resultSchema = schema.of(getCreationRowSchema(!isEquipmentModification));
                if (positiveAndNegativePExist) {
                    resultSchema = resultSchema
                        .test(
                            'checkATLeastThereIsOneNegativeP',
                            'ReactiveCapabilityCurveCreationErrorMissingNegativeP',
                            hasAtLeastOneNegativeP
                        )
                        .test(
                            'checkATLeastThereIsOnePositiveP',
                            'ReactiveCapabilityCurveCreationErrorMissingPositiveP',
                            hasAtLeastOnePositiveP
                        );
                }
                return resultSchema
                    .min(2, 'ReactiveCapabilityCurveCreationErrorMissingPoints')
                    .test('ifOneFieldThenAllFields', '', (values, context) =>
                        ifOneFieldThenAllFields(values, context, isEquipmentModification)
                    )
                    .test(
                        'checkAllValuesAreUnique',
                        'ReactiveCapabilityCurveCreationErrorPInvalid',
                        checkAllPValuesAreUnique
                    )
                    .test(
                        'checkAllValuesBetweenMinMax',
                        'ReactiveCapabilityCurveCreationErrorPOutOfRange',
                        checkAllPValuesBetweenMinMax
                    );
            },
            otherwise: (schema) => schema.of(getCreationRowSchema(false)),
        });

export const getReactiveCapabilityCurveValidationSchema = (
    id = FieldConstants.REACTIVE_CAPABILITY_CURVE_TABLE,
    positiveAndNegativePExist = false,
    isEquipmentModification = false
) => ({
    [id]: getReactiveCapabilityCurveValidationSchemaArray(positiveAndNegativePExist, isEquipmentModification),
});

function handleReactiveCapabilityCurveChoice(
    previousChoice: string | null | undefined,
    currentReactiveLimits: ReactiveLimitsFormData
) {
    const currentChoice = currentReactiveLimits?.[FieldConstants.REACTIVE_CAPABILITY_CURVE_CHOICE];
    if (currentChoice === 'MINMAX') {
        const hasAnyValue =
            currentReactiveLimits?.[FieldConstants.MAXIMUM_REACTIVE_POWER] ||
            currentReactiveLimits?.[FieldConstants.MINIMUM_REACTIVE_POWER];
        if (previousChoice === 'CURVE' && !hasAnyValue) {
            return 'CURVE';
        }
        return 'MINMAX';
    }
    if (currentChoice === 'CURVE') {
        const currentPoints = currentReactiveLimits?.[FieldConstants.REACTIVE_CAPABILITY_CURVE_TABLE];
        const hasAnyValue = currentPoints?.some((v) => v.p != null || v.maxQ != null || v.minQ != null);
        if (previousChoice === 'MINMAX' && !hasAnyValue) {
            return 'MINMAX';
        }
        return 'CURVE';
    }
    console.error(
        'Reactive capability curve choice is not valid, it should be either MINMAX or CURVE. We return MINMAX by default.'
    );
    return 'MINMAX';
}

// In case the user has changed the choice of the reactive capability curve, but not the values, we keep the original choice
export function toReactiveCapabilityCurveChoiceForGeneratorCreation(
    form: GeneratorCreationFormData,
    dto?: GeneratorCreationDto
) {
    let previousChoice: 'CURVE' | 'MINMAX' | undefined;
    if (dto) {
        previousChoice = dto.reactiveCapabilityCurve ? 'CURVE' : 'MINMAX';
    }
    return handleReactiveCapabilityCurveChoice(previousChoice, form.reactiveLimits);
}

// In case the user has changed the choice of the reactive capability curve, but not the values, we keep the original choice, or the network equipment value
export function toReactiveCapabilityCurveChoiceForGeneratorModification(
    form: GeneratorModificationFormData,
    generatorToModify: GeneratorFormInfos | undefined,
    dto?: GeneratorModificationDto
) {
    let editDataChoice;
    if (dto) {
        editDataChoice = dto.reactiveCapabilityCurve?.value === true ? 'CURVE' : 'MINMAX';
    }
    const networkChoice = generatorToModify?.reactiveCapabilityCurvePoints ? 'CURVE' : 'MINMAX';
    const previousChoice = editDataChoice ?? networkChoice;

    return handleReactiveCapabilityCurveChoice(previousChoice, form.reactiveLimits);
}
