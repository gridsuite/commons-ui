/**
 * Copyright (c) 2025, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import type { UUID } from 'node:crypto';
import { NetworkVisualizationParameters } from '../features/parameters/network-visualizations/network-visualizations.types';
import { ElementType } from '../utils';
import { fetchParameter } from './explore';

export function getNetworkVisualizationsParameters(paramsUuid: UUID): Promise<NetworkVisualizationParameters> {
    console.info('get network visualization parameters');
    return fetchParameter(paramsUuid, ElementType.NETWORK_VISUALIZATIONS_PARAMETERS);
}
