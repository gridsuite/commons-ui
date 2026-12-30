/**
 * Copyright (c) 2023, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import type { UUID } from 'node:crypto';
import { VoltageInitParameters } from '../features/parameters/voltage-init/voltage-init.type';
import { ElementType } from '../utils';
import { PREFIX_STUDY_SERVER_QUERIES } from './study';
import { fetchParameter } from './explore';

export function getVoltageInitUrl() {
    return `${PREFIX_STUDY_SERVER_QUERIES}/v1/voltage-init/`;
}

export function getVoltageInitParameters(parameterUuid: UUID): Promise<VoltageInitParameters> {
    console.info('get voltage init parameters');
    return fetchParameter(parameterUuid, ElementType.VOLTAGE_INIT_PARAMETERS);
}
