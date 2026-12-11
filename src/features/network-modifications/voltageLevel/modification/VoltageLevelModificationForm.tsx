/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { useState } from 'react';
import { Box, Grid, Tab, Tabs, TextField, Stack } from '@mui/material';
import { FormattedMessage } from 'react-intl';
import { useWatch } from 'react-hook-form';
import { FieldConstants, KiloAmpereAdornment, VoltageAdornment } from '../../../../utils';
import { filledTextField, PropertiesForm, tabbedFormStyles } from '../../common';
import { VoltageLevelDto } from './voltageLevelModification.types';
import { getTabIndicatorStyle, getTabStyle } from '../../../parameters/parameters-style';
import {
    BusbarSectionVMeasurementInfo,
    BusbarSectionVoltageMeasurementsForm,
} from '../../common/measurements/BusbarSectionVoltageMeasurementsForm';
import { AutocompleteInput, FloatInput, TextInput } from '../../../../components';
import { GridSection } from '../../../../components/composite/grid/grid-section';
import { VoltageLevelInvalidityForm } from './invalidity/VoltageLevelInvalidityForm';

enum VoltageLevelModificationTab {
    CHARACTERISTICS_TAB = 0,
    STATE_ESTIMATION_TAB = 1,
}

export interface VoltageLevelModificationFormProps {
    voltageLevelToModify?: VoltageLevelDto | null;
    busbarSections?: BusbarSectionVMeasurementInfo[];
    equipmentIdPrefilled?: boolean;
}

export function VoltageLevelModificationForm({
    voltageLevelToModify,
    busbarSections = [],
    equipmentIdPrefilled = true,
}: Readonly<VoltageLevelModificationFormProps>) {
    const equipmentId = useWatch({ name: FieldConstants.EQUIPMENT_ID });
    const watchHideSubstationField = useWatch({ name: FieldConstants.HIDE_SUBSTATION_FIELD, defaultValue: true });
    const [tabIndex, setTabIndex] = useState(VoltageLevelModificationTab.CHARACTERISTICS_TAB);

    return (
        <Stack spacing={2} sx={tabbedFormStyles.container}>
            <Grid>
                <Grid container spacing={2}>
                    <Grid size={4}>
                        {equipmentIdPrefilled ? (
                            <TextField
                                size="small"
                                fullWidth
                                label="ID"
                                value={equipmentId ?? ''}
                                slotProps={{
                                    input: {
                                        readOnly: true,
                                    },
                                }}
                                disabled
                                {...filledTextField}
                            />
                        ) : (
                            <TextInput
                                name={FieldConstants.EQUIPMENT_ID}
                                label="ID"
                                formProps={{ autoFocus: true, ...filledTextField }}
                            />
                        )}
                    </Grid>
                    <Grid size={4}>
                        <TextInput
                            name={FieldConstants.EQUIPMENT_NAME}
                            label="Name"
                            formProps={filledTextField}
                            clearable
                            previousValue={voltageLevelToModify?.name ?? undefined}
                        />
                    </Grid>
                    {!watchHideSubstationField && (
                        <Grid size={4}>
                            <AutocompleteInput
                                allowNewValue
                                forcePopupIcon
                                name={FieldConstants.SUBSTATION_ID}
                                label="SUBSTATION"
                                // Because of a mui/material bug, the disabled attribute does not work properly.
                                // It should be fixed after v5.12.2. For the moment, instead of fetching the
                                // substation list to display in this AutocompleteInput, we only show the current substation.
                                options={[voltageLevelToModify?.substationId ?? '']}
                                inputTransform={(value) => (value === null ? '' : value)}
                                outputTransform={(value) => value}
                                size="small"
                                formProps={filledTextField}
                                disabled // TODO: to be removed when it is possible to change the substation of a voltage level in the backend (Powsybl)
                            />
                        </Grid>
                    )}
                </Grid>
            </Grid>
            <Grid>
                <Tabs
                    value={tabIndex}
                    variant="scrollable"
                    onChange={(_event, newValue: number) => setTabIndex(newValue)}
                    slotProps={{
                        indicator: {
                            sx: getTabIndicatorStyle([], tabIndex),
                        },
                    }}
                >
                    <Tab
                        label={<FormattedMessage id="CharacteristicsTab" />}
                        sx={getTabStyle([], VoltageLevelModificationTab.CHARACTERISTICS_TAB)}
                    />
                    <Tab
                        label={<FormattedMessage id="StateEstimationTab" />}
                        sx={getTabStyle([], VoltageLevelModificationTab.STATE_ESTIMATION_TAB)}
                    />
                </Tabs>
            </Grid>
            <Box sx={tabbedFormStyles.scrollableContent}>
                <Box hidden={tabIndex !== VoltageLevelModificationTab.CHARACTERISTICS_TAB}>
                    <Grid>
                        <GridSection title="VoltageText" />
                        <Grid container spacing={2}>
                            <Grid size={4}>
                                <FloatInput
                                    name={FieldConstants.NOMINAL_V}
                                    label="NominalVoltage"
                                    adornment={VoltageAdornment}
                                    clearable
                                    previousValue={voltageLevelToModify?.nominalV}
                                />
                            </Grid>
                            <Grid size={4}>
                                <FloatInput
                                    name={FieldConstants.LOW_VOLTAGE_LIMIT}
                                    label="LowVoltageLimit"
                                    adornment={VoltageAdornment}
                                    clearable
                                    previousValue={voltageLevelToModify?.lowVoltageLimit ?? undefined}
                                />
                            </Grid>
                            <Grid size={4}>
                                <FloatInput
                                    name={FieldConstants.HIGH_VOLTAGE_LIMIT}
                                    label="HighVoltageLimit"
                                    adornment={VoltageAdornment}
                                    clearable
                                    previousValue={voltageLevelToModify?.highVoltageLimit ?? undefined}
                                />
                            </Grid>
                        </Grid>
                        <GridSection title="ShortCircuit" />
                        <Grid container spacing={2}>
                            <Grid size={4}>
                                <FloatInput
                                    name={FieldConstants.LOW_SHORT_CIRCUIT_CURRENT_LIMIT}
                                    label="LowShortCircuitCurrentLimit"
                                    adornment={KiloAmpereAdornment}
                                    clearable
                                    previousValue={voltageLevelToModify?.identifiableShortCircuit?.ipMin ?? undefined}
                                />
                            </Grid>
                            <Grid size={4}>
                                <FloatInput
                                    name={FieldConstants.HIGH_SHORT_CIRCUIT_CURRENT_LIMIT}
                                    label="HighShortCircuitCurrentLimit"
                                    adornment={KiloAmpereAdornment}
                                    clearable
                                    previousValue={voltageLevelToModify?.identifiableShortCircuit?.ipMax ?? undefined}
                                />
                            </Grid>
                        </Grid>
                        <PropertiesForm networkElementType="voltageLevel" isModification />
                    </Grid>
                </Box>
                <Box hidden={tabIndex !== VoltageLevelModificationTab.STATE_ESTIMATION_TAB}>
                    <VoltageLevelInvalidityForm voltageLevelToModify={voltageLevelToModify} />
                    <GridSection title="MeasurementsSection" />
                    <BusbarSectionVoltageMeasurementsForm busbarSections={busbarSections} />
                </Box>
            </Box>
        </Stack>
    );
}
