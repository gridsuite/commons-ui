/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Grid, TextField } from '@mui/material';
import { BatteryFormInfos } from '../batteryDialog.type';
import { filledTextField } from '../../common';
import { TextInput } from '../../../../components';
import { FieldConstants } from '../../../../utils';

export interface BatteryDialogHeaderProps {
    batteryToModify?: BatteryFormInfos | null;
    equipmentId?: string;
    equipmentIdPrefilled?: boolean;
}

export function BatteryDialogHeader({
    batteryToModify,
    equipmentId,
    equipmentIdPrefilled = true,
}: Readonly<BatteryDialogHeaderProps>) {
    return (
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
                    previousValue={batteryToModify?.name ?? undefined}
                    clearable
                />
            </Grid>
        </Grid>
    );
}
