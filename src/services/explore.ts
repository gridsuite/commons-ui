/**
 * Copyright (c) 2024, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import type { UUID } from 'node:crypto';
import { backendFetch, backendFetchJson, getRequestParamFromList, safeEncodeURIComponent } from './utils';
import { ElementAttributes } from '../utils/types/types';
import { NewFilterType } from '../components/composite/filter/filter.type';
import { ElementType } from '../utils';

const PREFIX_EXPLORE_SERVER_QUERIES = `${import.meta.env.VITE_API_GATEWAY}/explore`;

export function createFilter(
    newFilter: NewFilterType,
    name: string,
    description: string,
    parentDirectoryUuid: UUID | undefined | null,
    token?: string
) {
    const urlSearchParams = new URLSearchParams();
    urlSearchParams.append('name', name);
    urlSearchParams.append('description', description);
    if (parentDirectoryUuid) {
        urlSearchParams.append('parentDirectoryUuid', parentDirectoryUuid);
    }
    return backendFetch(
        `${PREFIX_EXPLORE_SERVER_QUERIES}/v1/explore/filters?${urlSearchParams.toString()}`,
        {
            method: 'post',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newFilter),
        },
        token
    );
}

export function saveFilter(filter: NewFilterType, name: string, description: string, token?: string) {
    const urlSearchParams = new URLSearchParams();
    urlSearchParams.append('name', name);
    urlSearchParams.append('description', description);
    return backendFetch(
        `${PREFIX_EXPLORE_SERVER_QUERIES}/v1/explore/filters/${filter.id}?${urlSearchParams.toString()}`,
        {
            method: 'put',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(filter),
        },
        token
    );
}

export async function fetchElementsInfos(
    ids: UUID[],
    elementTypes?: string[],
    equipmentTypes?: string[]
): Promise<ElementAttributes[]> {
    console.info('Fetching elements metadata');
    let final: ElementAttributes[] = [];
    const chunkSize = 50;
    for (let i = 0; i < ids.length; i += chunkSize) {
        const partitionIds = ids.slice(i, i + chunkSize);
        const idsParams = getRequestParamFromList(
            'ids',
            partitionIds.filter((id) => id) // filter falsy elements
        );
        const equipmentTypesParams = getRequestParamFromList('equipmentTypes', equipmentTypes);
        const elementTypesParams = getRequestParamFromList('elementTypes', elementTypes);
        const urlSearchParams = new URLSearchParams([
            ...idsParams,
            ...equipmentTypesParams,
            ...elementTypesParams,
        ]).toString();

        const url = `${PREFIX_EXPLORE_SERVER_QUERIES}/v1/explore/elements/metadata?${urlSearchParams}`;
        // eslint disable is present because of https://eslint.org/docs/latest/rules/no-await-in-loop#when-not-to-use-it
        // we use await here to avoid to do too many request to the server
        // eslint-disable-next-line no-await-in-loop
        const result = await backendFetchJson(url, {
            method: 'get',
            headers: { 'Content-Type': 'application/json' },
        });
        final = final.concat(result);
    }
    return final;
}

export function createParameter(
    newParameter: any,
    name: string,
    parameterType: ElementType,
    description: string,
    parentDirectoryUuid: UUID
) {
    const urlSearchParams = new URLSearchParams();
    urlSearchParams.append('name', name);
    urlSearchParams.append('type', parameterType);
    urlSearchParams.append('description', description);
    urlSearchParams.append('parentDirectoryUuid', parentDirectoryUuid);
    return backendFetch(`${PREFIX_EXPLORE_SERVER_QUERIES}/v1/explore/parameters?${urlSearchParams.toString()}`, {
        method: 'post',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newParameter),
    });
}

export function updateParameter(
    id: UUID,
    newParameter: any,
    name: string,
    parameterType: ElementType,
    description: string
) {
    const urlSearchParams = new URLSearchParams();
    urlSearchParams.append('name', name);
    urlSearchParams.append('type', parameterType);
    urlSearchParams.append('description', description);
    return backendFetch(`${PREFIX_EXPLORE_SERVER_QUERIES}/v1/explore/parameters/${id}?${urlSearchParams.toString()}`, {
        method: 'put',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newParameter),
    });
}

export function fetchParameter<T = unknown>(parameterUuid: UUID | string, parameterType: ElementType): Promise<T> {
    const urlSearchParams = new URLSearchParams();
    urlSearchParams.append('type', parameterType);
    const url = `${PREFIX_EXPLORE_SERVER_QUERIES}/v1/explore/parameters/${safeEncodeURIComponent(parameterUuid)}?${urlSearchParams.toString()}`;
    return backendFetchJson(url) as Promise<T>;
}

export function elementAlreadyExists(
    elementUuid: UUID | null | undefined,
    directoryUuid: UUID | null | undefined,
    elementName: string,
    elementType: ElementType
): Promise<boolean> {
    const urlSearchParams = new URLSearchParams();
    urlSearchParams.append('elementName', elementName);
    if (directoryUuid) {
        urlSearchParams.append('directoryUuid', directoryUuid);
    }
    urlSearchParams.append('elementType', elementType);
    if (elementUuid) {
        urlSearchParams.append('elementUuid', elementUuid);
    }
    const existsElementUrl = `${PREFIX_EXPLORE_SERVER_QUERIES}/v1/explore/elements/checkName?${urlSearchParams.toString()}`;
    console.debug(existsElementUrl);
    return backendFetch(existsElementUrl, { method: 'head' }).then(
        (response) => response.status !== 204 // HTTP 204 : No-content
    );
}

/**
 * @param elementUuid
 * @param element
 * @param elementType type of the updated element. Not required but providing it will slightly improve performance
 */
export function updateElement(
    elementUuid: UUID | undefined,
    element: Partial<ElementAttributes>,
    elementType?: ElementType
) {
    const urlSearchParams = new URLSearchParams();
    if (elementType) {
        urlSearchParams.append('type', elementType);
    }
    const url = `${PREFIX_EXPLORE_SERVER_QUERIES}/v1/explore/elements/${safeEncodeURIComponent(elementUuid)}?${urlSearchParams.toString()}`;
    const elementToUpdate: Partial<ElementAttributes> = element;
    if (elementType === ElementType.MODIFICATION) {
        elementToUpdate.elementUuid = elementUuid;
    }
    return backendFetch(url, {
        method: 'PUT',
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(elementToUpdate),
    });
}
