/**
 * Copyright (c) 2023, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import type { UUID } from 'node:crypto';
import { backendFetch, backendFetchJson } from './utils';
import { PREFIX_STUDY_SERVER_QUERIES } from './study';
import { fetchParameter } from './explore';
import type { LoadFlowParametersInfos } from '../utils/types/loadflow.type';
import { ElementType } from '../utils';

export function getLoadFlowUrl() {
    return `${PREFIX_STUDY_SERVER_QUERIES}/v1/loadflow/`;
}

export function getLoadFlowProviders() {
    console.info('get load flow providers');
    const getLoadFlowProvidersUrl = `${getLoadFlowUrl()}providers`;
    console.debug(getLoadFlowProvidersUrl);
    return backendFetchJson(getLoadFlowProvidersUrl);
}

export function getLoadFlowSpecificParametersDescription() {
    console.info('get load flow specific parameters description');
    const getLoadFlowSpecificParametersUrl = `${getLoadFlowUrl()}specific-parameters`;
    console.debug(getLoadFlowSpecificParametersUrl);
    return backendFetchJson(getLoadFlowSpecificParametersUrl);
}

export function getLoadFlowDefaultLimitReductions() {
    console.info('get load flow default limit reductions');
    const getLoadFlowDefaultLimitReductionsUrl = `${getLoadFlowUrl()}parameters/default-limit-reductions`;
    console.debug(getLoadFlowDefaultLimitReductionsUrl);
    return backendFetchJson(getLoadFlowDefaultLimitReductionsUrl);
}

export function fetchLoadFlowParameters(parameterUuid: string): Promise<LoadFlowParametersInfos> {
    console.info('fetch load flow parameters');
    return fetchParameter<LoadFlowParametersInfos>(parameterUuid, ElementType.LOADFLOW_PARAMETERS);
}

export function setLoadFlowParameters(parameterUuid: UUID, newParams: any) {
    console.info('set load flow parameters');
    const setLoadFlowParametersUrl = `${getLoadFlowUrl()}parameters/${parameterUuid}`;
    console.debug(setLoadFlowParametersUrl);
    return backendFetch(setLoadFlowParametersUrl, {
        method: 'PUT',
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
        },
        body: newParams ? JSON.stringify(newParams) : null,
    });
}

export function resetLoadFlowParameters(parameterUuid: UUID) {
    console.info('reset load flow parameters');
    const uri = `${getLoadFlowUrl()}parameters/${parameterUuid}/reset`;
    console.debug(uri);
    return backendFetch(uri, {
        method: 'PUT',
    });
}
