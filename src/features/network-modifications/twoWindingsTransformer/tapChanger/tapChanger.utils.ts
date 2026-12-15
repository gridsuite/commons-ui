/**
 * Copyright (c) 2025, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { IntlShape } from 'react-intl';
import { FieldConstants, REGULATION_SIDES } from '../../../../utils';
import { TapChangerStep, TapChangerStepMapInfos } from '../common/twoWindingsTransformer.types';
import { REGULATION_TYPES } from '../../common/voltageRegulation/voltageRegulation.utils';

export const getRegulationTypeLabel = (twt: any, tap: any, intl: IntlShape) => {
    if (tap?.regulatingTerminalConnectableId != null) {
        return tap?.regulatingTerminalConnectableId === twt?.id
            ? intl.formatMessage({ id: REGULATION_TYPES.LOCAL.label })
            : intl.formatMessage({ id: REGULATION_TYPES.DISTANT.label });
    }
    return null;
};

export const getTapSideLabel = (twt: any, tap: any, intl: IntlShape) => {
    if (!tap || !twt) {
        return null;
    }
    if (tap?.regulatingTerminalConnectableId === twt?.id) {
        return tap?.regulatingTerminalVlId === twt?.voltageLevelId1
            ? intl.formatMessage({ id: REGULATION_SIDES.SIDE1.label })
            : intl.formatMessage({ id: REGULATION_SIDES.SIDE2.label });
    }
    return null;
};

export const parseTapChangerImportRow = (
    row: Record<string, string>,
    intl: IntlShape,
    includeAlpha = false
): Record<string, string | number> => {
    const fields: { field: string; messageId: string; defaultValue: number }[] = [
        { field: FieldConstants.STEPS_RESISTANCE, messageId: 'ImportFileResistance', defaultValue: 0 },
        { field: FieldConstants.STEPS_REACTANCE, messageId: 'ImportFileReactance', defaultValue: 0 },
        { field: FieldConstants.STEPS_CONDUCTANCE, messageId: 'ImportFileConductance', defaultValue: 0 },
        { field: FieldConstants.STEPS_SUSCEPTANCE, messageId: 'ImportFileSusceptance', defaultValue: 0 },
        { field: FieldConstants.STEPS_RATIO, messageId: 'Ratio', defaultValue: 1 },
    ];
    if (includeAlpha) {
        fields.push({ field: FieldConstants.STEPS_ALPHA, messageId: 'ImportFileAlpha', defaultValue: 1 });
    }

    const values: Record<string, string | number> = Object.fromEntries(
        fields.map(({ field, messageId, defaultValue }) => {
            const parsedValue = Number.parseFloat(row[intl.formatMessage({ id: messageId })]);
            return [field, Number.isNaN(parsedValue) ? defaultValue : parsedValue];
        })
    );
    return values;
};

const STEP_DATA_FIELDS = [
    FieldConstants.STEPS_TAP,
    FieldConstants.STEPS_RESISTANCE,
    FieldConstants.STEPS_REACTANCE,
    FieldConstants.STEPS_CONDUCTANCE,
    FieldConstants.STEPS_SUSCEPTANCE,
    FieldConstants.STEPS_RATIO,
    FieldConstants.STEPS_ALPHA,
] as const;

const isStepEqual = (step: TapChangerStep, previousStep: TapChangerStep) =>
    STEP_DATA_FIELDS.every((field) => {
        const value = step[field];
        const previousValue = previousStep[field];
        if (value == null || previousValue == null) {
            return value == null && previousValue == null;
        }
        return Number(value) === Number(previousValue);
    });

export const compareStepsWithPreviousValues = (tapSteps: TapChangerStep[], previousValues?: TapChangerStep[]) => {
    if (previousValues === undefined) {
        return false;
    }
    if (tapSteps.length !== previousValues?.length) {
        return false;
    }
    return tapSteps.every((step, index) => isStepEqual(step, previousValues[index]));
};

export const computeHighTapPosition = (steps: Record<number, TapChangerStepMapInfos>) => {
    const values = steps ? Object.keys(steps).map(Number) : [];
    return values.length > 0 ? Math.max(...values) : null;
};

interface TapChangerInfos {
    regulatingTerminalConnectableType: string;
    regulatingTerminalConnectableId: string;
    regulatingTerminalVlId: string;
}

export const getTapChangerEquipmentSectionTypeValue = (tapChanger: TapChangerInfos) => {
    if (!tapChanger?.regulatingTerminalConnectableType) {
        return null;
    }
    return `${tapChanger?.regulatingTerminalConnectableType} : ${tapChanger?.regulatingTerminalConnectableId}`;
};

export function toTapChangerStepList(
    stepsRecord: Record<number, TapChangerStepMapInfos> | undefined
): TapChangerStep[] | undefined {
    if (stepsRecord) {
        return Object.keys(stepsRecord)
            .map((key) => {
                const index = Number(key);
                return {
                    ...stepsRecord[index],
                    [FieldConstants.STEPS_TAP]: index,
                };
            })
            .sort((a, b) => {
                return a[FieldConstants.STEPS_TAP] - b[FieldConstants.STEPS_TAP];
            });
    }
    return undefined;
}
