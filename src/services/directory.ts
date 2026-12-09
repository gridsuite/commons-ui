/**
 * Copyright (c) 2024, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import type { UUID } from 'node:crypto';
import { backendFetch, backendFetchJson, getRequestParamFromList } from './utils';
import { ElementAttributes, PermissionType } from '../utils/types/types';
import { ElementType } from '../utils/types/elementType';

const PREFIX_EXPLORE_SERVER_QUERIES = `${import.meta.env.VITE_API_GATEWAY}/explore`;

export function fetchRootFolders(types: string[]): Promise<ElementAttributes[]> {
    console.info('Fetching Root Directories');

    // Add params to Url
    const urlSearchParams = getRequestParamFromList('elementTypes', types).toString();
    const fetchRootFoldersUrl = `${PREFIX_EXPLORE_SERVER_QUERIES}/v1/explore/directories/root-directories?${urlSearchParams}`;
    return backendFetchJson(fetchRootFoldersUrl, {
        method: 'get',
        headers: { 'Content-Type': 'application/json' },
    });
}

export function fetchDirectoryContent(
    directoryUuid: UUID,
    types?: string[],
    recursive?: boolean
): Promise<ElementAttributes[]> {
    console.info("Fetching Folder content '%s'", directoryUuid);

    // Add params to Url
    const searchParams = getRequestParamFromList('elementTypes', types);
    if (recursive) {
        // the whole content of the directory, at any depth
        searchParams.append('recursive', 'true');
    }
    const urlSearchParams = searchParams.toString();

    const fetchDirectoryContentUrl = `${PREFIX_EXPLORE_SERVER_QUERIES}/v1/explore/directories/${directoryUuid}/elements${
        urlSearchParams ? `?${urlSearchParams}` : ''
    }`;
    return backendFetchJson(fetchDirectoryContentUrl, {
        method: 'get',
        headers: { 'Content-Type': 'application/json' },
    });
}

export function fetchDirectoryElementPath(elementUuid: UUID): Promise<ElementAttributes[]> {
    console.info(`Fetching element '${elementUuid}' and its parents info ...`);
    const fetchPathUrl = `${PREFIX_EXPLORE_SERVER_QUERIES}/v1/explore/directories/elements/${encodeURIComponent(
        elementUuid
    )}/path`;
    console.debug(fetchPathUrl);
    return backendFetchJson(fetchPathUrl, {
        method: 'get',
        headers: { 'Content-Type': 'application/json' },
    });
}

export function hasElementPermission(elementUuid: UUID, permission: PermissionType) {
    const url = `${PREFIX_EXPLORE_SERVER_QUERIES}/v1/explore/elements/${elementUuid}?permission=${permission}`;
    console.debug(url);
    return backendFetch(url, { method: 'get' })
        .then((response) => response.status === 200)
        .catch(() => {
            console.info(`${permission} permission denied for element or directory ${elementUuid}`);
            return false;
        });
}

export function fetchElementsPermissions(elementUuids: UUID[]): Promise<Record<string, PermissionType>> {
    console.info("fetch elements' permission");

    let url = `${PREFIX_EXPLORE_SERVER_QUERIES}/v1/explore/elements/permissions`;
    if (elementUuids?.length > 0) {
        const urlSearchParams = new URLSearchParams();
        elementUuids.forEach((id) => urlSearchParams.append('ids', id));
        url += `?${urlSearchParams.toString()}`;
    }
    console.debug(url);
    return backendFetchJson(url);
}

/**
 * @param elementUuids
 * @param elementType type of the elementUuids. not required but improves performance if it is sent
 */
export function fetchElementNames(
    elementUuids: Set<string>,
    elementType?: ElementType
): Promise<Record<string, string>> {
    console.info('fetch directory element names');

    const params = new URLSearchParams();
    elementUuids.forEach((id) => {
        params.append('ids', id);
        if (elementType) {
            params.append('elementType', elementType);
        }
    });

    const url = `${PREFIX_EXPLORE_SERVER_QUERIES}/v1/explore/elements/name?${params.toString()}`;
    console.log(url);

    return backendFetchJson(url);
}
