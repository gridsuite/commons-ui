/**
 * Copyright (c) 2024, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import * as yup from 'yup';
import { REAL_PERCENTAGE } from '../../../../utils/constants/translationKeys';

export const LIMIT_SCALINGS_FORM = 'limitScalingsForm';
export const VOLTAGE_LEVELS_FORM = 'voltageLevelsForm';
export const IST_FORM = 'istForm';
export const LIMIT_DURATION_FORM = 'limitScalingForm';

export interface IVoltageLevel {
    nominalV: number;
    lowBound: number;
    highBound: number;
}

export interface ILimitDuration {
    lowBound: number;
    lowClosed: boolean;
    highBound: number;
    highClosed: boolean;
}

export interface ITemporaryLimitScaling {
    reduction: number;
    limitDuration: ILimitDuration;
}

export interface ILimitScalingsByVoltageLevel {
    voltageLevel: IVoltageLevel;
    permanentLimitReduction: number;
    temporaryLimitReductions: ITemporaryLimitScaling[];
}

export interface LimitScalingIColumnsDef {
    label: React.ReactNode;
    dataKey: string;
    tooltip: React.ReactNode;
    width?: string;
}

export const COLUMNS_DEFINITIONS_LIMIT_SCALINGS: LimitScalingIColumnsDef[] = [
    {
        label: 'voltageRange',
        dataKey: VOLTAGE_LEVELS_FORM,
        tooltip: 'voltageRange',
    },
    {
        label: 'IST',
        dataKey: IST_FORM,
        tooltip: 'IST',
    },
];

/* TODO: a cleaner solution can be done by using yup.array()
 Instead of creating a schema for each limit duration individually,
 we can use yup.array() to define an array of limit durations directly. */
const getLimitDurationsFormSchema = (nbLimits: number) => {
    const limitDurationsFormSchema: Record<string, yup.NumberSchema> = {};
    for (let i = 0; i < nbLimits; i++) {
        limitDurationsFormSchema[LIMIT_DURATION_FORM + i] = yup
            .number()
            .min(0, REAL_PERCENTAGE)
            .max(1, REAL_PERCENTAGE)
            .nullable()
            .required();
    }
    return limitDurationsFormSchema;
};

export const getLimitScalingsFormSchema = (nbTemporaryLimits: number) => {
    return yup
        .object()
        .shape({
            [LIMIT_SCALINGS_FORM]:
                nbTemporaryLimits === 0
                    ? yup.mixed().notRequired() // ignore validation
                    : yup.array().of(
                          yup.object().shape({
                              [VOLTAGE_LEVELS_FORM]: yup.string(),
                              [IST_FORM]: yup
                                  .number()
                                  .min(0, REAL_PERCENTAGE)
                                  .max(1, REAL_PERCENTAGE)
                                  .nullable()
                                  .required(),
                              ...getLimitDurationsFormSchema(nbTemporaryLimits),
                          })
                      ),
        })
        .required();
};

const toFormValuesFromTemporaryLimits = (limits: ITemporaryLimitScaling[]) =>
    limits.reduce((acc: Record<string, number>, limit, index) => {
        acc[LIMIT_DURATION_FORM + index] = limit.reduction;
        return acc;
    }, {});

export const toFormValuesLimitScalings = (limits: ILimitScalingsByVoltageLevel[] | null) =>
    !limits
        ? {}
        : {
              [LIMIT_SCALINGS_FORM]: limits.map((vlLimits) => ({
                  [VOLTAGE_LEVELS_FORM]: `${vlLimits.voltageLevel.nominalV} kV`,
                  [IST_FORM]: vlLimits.permanentLimitReduction,
                  ...toFormValuesFromTemporaryLimits(vlLimits.temporaryLimitReductions),
              })),
          };
