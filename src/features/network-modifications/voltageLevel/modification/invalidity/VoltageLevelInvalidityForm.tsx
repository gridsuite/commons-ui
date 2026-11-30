/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * SPDX-License-Identifier: MPL-2.0
 */

import { Box, Grid } from '@mui/material';
import { useCallback } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { useIntl } from 'react-intl';
import { CheckboxNullableInput, GridSection, SelectInput } from '../../../../../components';
import { FieldConstants } from '../../../../../utils';
import { VoltageLevelDto } from '../voltageLevelModification.types';
import {
    DEFAULT_VOLTAGE_LEVEL_INVALIDITY_TYPE,
    getVoltageLevelInvalidityTypeLabel,
    VOLTAGE_LEVEL_INVALIDITY_TYPES,
} from './voltageLevelInvalidity.utils';

export interface VoltageLevelInvalidityFormProps {
    voltageLevelToModify?: VoltageLevelDto | null;
}

export function VoltageLevelInvalidityForm({ voltageLevelToModify }: Readonly<VoltageLevelInvalidityFormProps>) {
    const intl = useIntl();
    const { setValue } = useFormContext();
    const invalidityOn = useWatch({ name: FieldConstants.INVALIDITY_ON });
    const invalidityType = useWatch({ name: FieldConstants.INVALIDITY_TYPE });

    const previousInvalidityType = voltageLevelToModify?.invalidityType;
    const previousInvalidityTypeLabel = getVoltageLevelInvalidityTypeLabel(previousInvalidityType);

    const showInvalidityType = invalidityOn ?? (previousInvalidityType != null || invalidityType != null);

    const handleInvalidityOnChange = useCallback(
        (newInvalidityOn: boolean | null) => {
            const newInvalidityType = newInvalidityOn
                ? (previousInvalidityType ?? DEFAULT_VOLTAGE_LEVEL_INVALIDITY_TYPE)
                : null;
            setValue(FieldConstants.INVALIDITY_TYPE, newInvalidityType, { shouldDirty: true, shouldValidate: true });
        },
        [previousInvalidityType, setValue]
    );

    const getPreviousInvalidityOn = () => {
        if (!voltageLevelToModify) {
            return undefined;
        }
        return intl.formatMessage({ id: previousInvalidityType ? 'On' : 'Off' });
    };

    return (
        <Box sx={{ width: '100%' }}>
            <GridSection title="VoltageLevelInvaliditySection" />
            <Grid container spacing={2}>
                <Grid size={4} sx={{ marginLeft: '18px' }}>
                    <CheckboxNullableInput
                        name={FieldConstants.INVALIDITY_ON}
                        label="VoltageLevelInvalidityOn"
                        previousValue={getPreviousInvalidityOn()}
                        onChange={handleInvalidityOnChange}
                    />
                </Grid>
                {showInvalidityType && (
                    <Grid size={4}>
                        <SelectInput
                            name={FieldConstants.INVALIDITY_TYPE}
                            label="VoltageLevelInvalidityType"
                            options={VOLTAGE_LEVEL_INVALIDITY_TYPES}
                            fullWidth
                            size="small"
                            previousValue={
                                previousInvalidityTypeLabel && intl.formatMessage({ id: previousInvalidityTypeLabel })
                            }
                        />
                    </Grid>
                )}
            </Grid>
        </Box>
    );
}
