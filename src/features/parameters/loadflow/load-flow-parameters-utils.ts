/**
 * Copyright (c) 2024, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { UseFormReturn } from 'react-hook-form';
import * as yup from 'yup';
import {
    ADVANCED_PARAMETERS,
    COMMON_PARAMETERS,
    ILimitScalingsByVoltageLevel,
    IST_FORM,
    LIMIT_DURATION_FORM,
    LIMIT_SCALINGS_FORM,
    SPECIFIC_PARAMETERS,
    toFormValuesLimitScalings,
} from '../common';
import {
    BALANCE_TYPE,
    CONNECTED_MODE,
    COUNTRIES_TO_BALANCE,
    DC,
    DC_POWER_FACTOR,
    DC_USE_TRANSFORMER_RATIO,
    DEFAULT_LIMIT_SCALING_VALUE,
    DISTRIBUTED_SLACK,
    HVDC_AC_EMULATION,
    PARAM_LIMIT_SCALING,
    PARAM_PROVIDER_OPENLOADFLOW,
    PHASE_SHIFTER_REGULATION_ON,
    READ_SLACK_BUS,
    SHUNT_COMPENSATOR_VOLTAGE_CONTROL_ON,
    TWT_SPLIT_SHUNT_ADMITTANCE,
    USE_REACTIVE_LIMITS,
    VOLTAGE_INIT_MODE,
    WRITE_SLACK_BUS,
} from './constants';
import { advancedParams } from './load-flow-advanced-parameters';
import { ParameterValue } from '../../../utils';

export enum TabValues {
    GENERAL = 'General',
    LIMIT_SCALINGS = 'LimitReductions',
    ADVANCED = 'Advanced',
    PROVIDER_SPECIFIC = 'ProviderSpecific',
}

export const TAB_VALUES = Object.values(TabValues);

export const TAB_FIELDS: Record<TabValues, string[]> = {
    [TabValues.GENERAL]: [COMMON_PARAMETERS],
    [TabValues.PROVIDER_SPECIFIC]: [SPECIFIC_PARAMETERS],
    [TabValues.ADVANCED]: [ADVANCED_PARAMETERS],
    [TabValues.LIMIT_SCALINGS]: [LIMIT_SCALINGS_FORM],
};

export const getBasicLoadFlowParametersFormSchema = () => {
    return yup.object().shape({
        [PHASE_SHIFTER_REGULATION_ON]: yup.boolean().required(),
        [DC]: yup.boolean().required(),
        [BALANCE_TYPE]: yup.string().required(),
        [COUNTRIES_TO_BALANCE]: yup.array().of(yup.string()).required(),
        [CONNECTED_MODE]: yup.string().required(),
        [HVDC_AC_EMULATION]: yup.boolean().required(),
    });
};

export const getAdvancedLoadFlowParametersFormSchemaFields = () => {
    return yup.object().shape({
        [VOLTAGE_INIT_MODE]: yup.string().required(),
        [USE_REACTIVE_LIMITS]: yup.boolean().required(),
        [TWT_SPLIT_SHUNT_ADMITTANCE]: yup.boolean().required(),
        [READ_SLACK_BUS]: yup.boolean().required(),
        [WRITE_SLACK_BUS]: yup.boolean().required(),
        [DISTRIBUTED_SLACK]: yup.boolean().required(),
        [SHUNT_COMPENSATOR_VOLTAGE_CONTROL_ON]: yup.boolean().required(),
        [DC_USE_TRANSFORMER_RATIO]: yup.boolean().required(),
        [DC_POWER_FACTOR]: yup
            .number()
            .required()
            .positive('dcPowerFactorGreaterThan0')
            .max(1, 'dcPowerFactorLessOrEqualThan1'),
    });
};

export const getCommonLoadFlowParametersFormSchema = () => {
    return yup.object().shape({
        [COMMON_PARAMETERS]: yup.object().shape({
            ...getBasicLoadFlowParametersFormSchema().fields,
        }),
    });
};

export const getAdvancedLoadFlowParametersFormSchema = () => {
    return yup.object().shape({
        [ADVANCED_PARAMETERS]: yup.object().shape({
            ...getAdvancedLoadFlowParametersFormSchemaFields().fields,
        }),
    });
};

export const setLimitScalings = (
    provider: string,
    defaultLimitScalings: ILimitScalingsByVoltageLevel[],
    limitScalings: ILimitScalingsByVoltageLevel[] | null,
    limitReduction: number | null,
    formMethods: UseFormReturn
) => {
    if (provider === PARAM_PROVIDER_OPENLOADFLOW) {
        formMethods.setValue(
            LIMIT_SCALINGS_FORM,
            toFormValuesLimitScalings(limitScalings ?? defaultLimitScalings)[LIMIT_SCALINGS_FORM]
        );
        formMethods.setValue(PARAM_LIMIT_SCALING, null);
    } else {
        formMethods.setValue(PARAM_LIMIT_SCALING, limitReduction ?? DEFAULT_LIMIT_SCALING_VALUE);
        formMethods.clearErrors(LIMIT_SCALINGS_FORM);
    }
};

export const mapLimitScalings = (
    vlLimits: ILimitScalingsByVoltageLevel,
    formLimits: Record<string, unknown>[],
    indexVl: number
): ILimitScalingsByVoltageLevel => {
    const vlLNewLimits: ILimitScalingsByVoltageLevel = {
        ...vlLimits,
        permanentLimitReduction: formLimits[indexVl][IST_FORM] as number,
    };
    vlLimits.temporaryLimitReductions.forEach((temporaryLimit, index) => {
        vlLNewLimits.temporaryLimitReductions[index] = {
            ...temporaryLimit,
            reduction: formLimits[indexVl][LIMIT_DURATION_FORM + index] as number,
        };
    });
    return vlLNewLimits;
};

export function splitCommonParameters(commonParameters?: Record<string, ParameterValue>): {
    advancedParameters: Record<string, ParameterValue>;
    commonParameters: Record<string, ParameterValue>;
} {
    if (!commonParameters) {
        return {
            advancedParameters: {},
            commonParameters: {},
        };
    }
    const advancedParamNames = new Set(advancedParams.map((param) => param.name));

    return Object.entries(commonParameters).reduce(
        (acc, [key, value]) => {
            if (advancedParamNames.has(key)) {
                acc.advancedParameters[key] = value;
            } else {
                acc.commonParameters[key] = value;
            }

            return acc;
        },
        {
            advancedParameters: {},
            commonParameters: {},
        } as {
            advancedParameters: Record<string, ParameterValue>;
            commonParameters: Record<string, ParameterValue>;
        }
    );
}
