/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { Grid } from '@mui/material';
import { SelectInput, TextInput } from '../../../components';
import { FieldConstants } from '../../../utils';
import { OPERATING_STATUS_ACTION_OPTIONS } from './operatingStatus.utils';

export function OperatingStatusForm() {
    return (
        <Grid container spacing={2} sx={{ pt: 2 }}>
            <Grid size={6}>
                <TextInput name={FieldConstants.EQUIPMENT_ID} label="ID" />
            </Grid>
            <Grid size={6}>
                <SelectInput
                    name={FieldConstants.OPERATING_STATUS_ACTION}
                    label="OperatingStatusAction"
                    options={OPERATING_STATUS_ACTION_OPTIONS}
                    fullWidth
                    size="small"
                />
            </Grid>
        </Grid>
    );
}
