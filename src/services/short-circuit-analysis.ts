/**
 * Copyright (c) 2025, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { UUID } from 'node:crypto';
import { backendFetch, backendFetchJson } from './utils';
import { ShortCircuitParametersInfos } from '../features/parameters/short-circuit/short-circuit-parameters.type';
import { ElementType } from '../utils';
import { PREFIX_STUDY_SERVER_QUERIES } from './study';
import { fetchParameter } from './explore';

function getShortCircuitUrl() {
    return `${PREFIX_STUDY_SERVER_QUERIES}/v1/shortcircuit/`;
}

export function getShortCircuitSpecificParametersDescription() {
    console.info('get short circuit specific parameters description');
    const getShortCircuitSpecificParametersUrl = `${getShortCircuitUrl()}parameters/specific-parameters`;
    console.debug(getShortCircuitSpecificParametersUrl);
    return backendFetchJson(getShortCircuitSpecificParametersUrl);
}

export function fetchShortCircuitParameters(parameterUuid: string): Promise<ShortCircuitParametersInfos> {
    console.info('get short circuit analysis parameters');
    return fetchParameter(parameterUuid, ElementType.SHORT_CIRCUIT_PARAMETERS);
}

export function updateShortCircuitParameters(parameterUuid: UUID, newParams: any) {
    console.info('set short circuit parameters');
    const setShortCircuitParametersUrl = `${getShortCircuitUrl()}parameters/${parameterUuid}`;
    console.debug(setShortCircuitParametersUrl);
    return backendFetch(setShortCircuitParametersUrl, {
        method: 'PUT',
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
        },
        body: newParams ? JSON.stringify(newParams) : null,
    });
}

export function resetShortCircuitParameters(parameterUuid: UUID) {
    console.info('reset short circuit parameters');
    const uri = `${getShortCircuitUrl()}parameters/${parameterUuid}/reset`;
    console.debug(uri);
    return backendFetch(uri, {
        method: 'PUT',
    });
}
