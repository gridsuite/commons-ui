/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { array, boolean, InferType, number, object, ref, string } from 'yup';
import {
    getPropertiesFromModification,
    modificationPropertiesSchema,
    toModificationProperties,
} from '../../common/properties/propertyUtils';
import { convertInputValue, convertOutputValue } from '../../../../utils/conversionUtils';
import {
    FieldConstants,
    ModificationType,
    MUST_BE_GREATER_OR_EQUAL_TO_ZERO,
    sanitizeString,
    SHORT_CIRCUIT_CURRENT_LIMIT_MUST_BE_GREATER_OR_EQUAL_TO_ZERO,
    toModificationOperation,
} from '../../../../utils';
import { FieldType } from '../../../../utils/types/fieldType';
import { VoltageLevelModificationDto } from './voltageLevelModification.types';
import { BbsMeasurementItem } from '../../common';
import {
    getVoltageLevelInvalidityValidationSchemaObject,
    voltageLevelInvalidityEmptyFormData,
} from './invalidity/voltageLevelInvalidity.utils';

export const voltageLevelModificationFormSchema = object()
    .shape({
        [FieldConstants.EQUIPMENT_ID]: string().required(),
        [FieldConstants.EQUIPMENT_NAME]: string().nullable(),
        [FieldConstants.HIDE_SUBSTATION_FIELD]: boolean().required(),
        [FieldConstants.SUBSTATION_ID]: string().nullable(),
        [FieldConstants.NOMINAL_V]: number().nullable().min(0, MUST_BE_GREATER_OR_EQUAL_TO_ZERO),
        [FieldConstants.LOW_VOLTAGE_LIMIT]: number()
            .nullable()
            .min(0, MUST_BE_GREATER_OR_EQUAL_TO_ZERO)
            .when([FieldConstants.HIGH_VOLTAGE_LIMIT], {
                is: (highVoltageLimit: number) => highVoltageLimit != null,
                then: (schema) =>
                    schema.max(ref(FieldConstants.HIGH_VOLTAGE_LIMIT), 'voltageLevelNominalVoltageMaxValueError'),
            }),
        [FieldConstants.HIGH_VOLTAGE_LIMIT]: number().nullable().min(0, MUST_BE_GREATER_OR_EQUAL_TO_ZERO),
        [FieldConstants.LOW_SHORT_CIRCUIT_CURRENT_LIMIT]: number()
            .nullable()
            .min(0, SHORT_CIRCUIT_CURRENT_LIMIT_MUST_BE_GREATER_OR_EQUAL_TO_ZERO)
            .when([FieldConstants.HIGH_SHORT_CIRCUIT_CURRENT_LIMIT], {
                is: (highShortCircuitCurrentLimit: number) => highShortCircuitCurrentLimit != null,
                then: (schema) =>
                    schema.max(
                        ref(FieldConstants.HIGH_SHORT_CIRCUIT_CURRENT_LIMIT),
                        'ShortCircuitCurrentLimitMinMaxError'
                    ),
            }),
        [FieldConstants.HIGH_SHORT_CIRCUIT_CURRENT_LIMIT]: number()
            .nullable()
            .min(0, SHORT_CIRCUIT_CURRENT_LIMIT_MUST_BE_GREATER_OR_EQUAL_TO_ZERO),
    })
    .concat(getVoltageLevelInvalidityValidationSchemaObject())
    .concat(modificationPropertiesSchema);

export type VoltageLevelModificationFormData = InferType<typeof voltageLevelModificationFormSchema>;

export const voltageLevelModificationEmptyFormData: VoltageLevelModificationFormData = {
    equipmentID: '',
    equipmentName: '',
    hideSubstationField: true,
    nominalV: null,
    lowVoltageLimit: null,
    highVoltageLimit: null,
    lowShortCircuitCurrentLimit: null,
    highShortCircuitCurrentLimit: null,
    ...voltageLevelInvalidityEmptyFormData,
    AdditionalProperties: [],
};

export const voltageLevelModificationFormToDto = (
    formData: VoltageLevelModificationFormData
): VoltageLevelModificationDto => ({
    type: ModificationType.VOLTAGE_LEVEL_MODIFICATION,
    equipmentId: formData.equipmentID,
    equipmentName: toModificationOperation(sanitizeString(formData.equipmentName)),
    nominalV: toModificationOperation(formData.nominalV ?? null),
    lowVoltageLimit: toModificationOperation(formData.lowVoltageLimit ?? null),
    highVoltageLimit: toModificationOperation(formData.highVoltageLimit ?? null),
    ipMin: toModificationOperation(
        convertOutputValue(FieldType.LOW_SHORT_CIRCUIT_CURRENT_LIMIT, formData.lowShortCircuitCurrentLimit)
    ),
    ipMax: toModificationOperation(
        convertOutputValue(FieldType.HIGH_SHORT_CIRCUIT_CURRENT_LIMIT, formData.highShortCircuitCurrentLimit)
    ),
    invalidityOn: toModificationOperation(formData.invalidityOn),
    invalidityType: toModificationOperation(formData.invalidityType),
    properties: toModificationProperties(formData),
});

export const voltageLevelModificationDtoToForm = (
    voltageLevelDto: VoltageLevelModificationDto,
    includePreviousValues = true
): VoltageLevelModificationFormData => ({
    equipmentID: voltageLevelDto.equipmentId,
    equipmentName: voltageLevelDto.equipmentName?.value ?? '',
    hideSubstationField: true,
    nominalV: voltageLevelDto.nominalV?.value ?? null,
    lowVoltageLimit: voltageLevelDto.lowVoltageLimit?.value ?? null,
    highVoltageLimit: voltageLevelDto.highVoltageLimit?.value ?? null,
    lowShortCircuitCurrentLimit:
        convertInputValue(FieldType.LOW_SHORT_CIRCUIT_CURRENT_LIMIT, voltageLevelDto.ipMin?.value) ?? null,
    highShortCircuitCurrentLimit:
        convertInputValue(FieldType.HIGH_SHORT_CIRCUIT_CURRENT_LIMIT, voltageLevelDto.ipMax?.value) ?? null,
    invalidityOn: voltageLevelDto.invalidityOn?.value ?? null,
    invalidityType: voltageLevelDto.invalidityType?.value ?? null,
    ...getPropertiesFromModification(voltageLevelDto.properties, includePreviousValues),
});

const bbsMeasurementItemSchema = object().shape({
    busbarSectionId: string().required(),
    value: number().nullable().defined(),
    validity: boolean().nullable().defined(),
});

export const voltageLevelModificationWithMeasurementsFormSchema = voltageLevelModificationFormSchema.concat(
    object().shape({
        busbarSectionVMeasurements: array().of(bbsMeasurementItemSchema).nullable().defined(),
    })
);

export type VoltageLevelModificationWithMeasurementsFormData = VoltageLevelModificationFormData & {
    busbarSectionVMeasurements: BbsMeasurementItem[] | null;
};

export const voltageLevelModificationWithMeasurementsDtoToForm = (
    dto: VoltageLevelModificationDto,
    includePreviousValues = true
): VoltageLevelModificationWithMeasurementsFormData => ({
    ...voltageLevelModificationDtoToForm(dto, includePreviousValues),
    busbarSectionVMeasurements:
        dto.busbarSectionVMeasurements?.map((m) => ({
            busbarSectionId: m.busbarSectionId,
            value: m.vMeasurementValue?.value ?? null,
            validity: m.vMeasurementValidity?.value ?? null,
        })) ?? [],
});

export const voltageLevelModificationWithMeasurementsFormToDto = (
    formData: VoltageLevelModificationWithMeasurementsFormData
): VoltageLevelModificationDto => {
    const measurements = formData.busbarSectionVMeasurements;
    return {
        ...voltageLevelModificationFormToDto(formData),
        busbarSectionVMeasurements:
            measurements && measurements.length > 0
                ? measurements.map((item) => ({
                      busbarSectionId: item.busbarSectionId,
                      vMeasurementValue: toModificationOperation(item.value ?? null),
                      vMeasurementValidity: toModificationOperation(item.validity ?? null),
                  }))
                : null,
    };
};
