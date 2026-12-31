/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import type { UUID } from 'node:crypto';
import { backendFetch, backendFetchJson, safeEncodeURIComponent } from './utils';
import { PREFIX_STUDY_SERVER_QUERIES } from './study';
import { ComposedModificationMetadata, NetworkModificationMetadata } from '../utils';

export const getStudyUrlWithNodeUuid = (studyUuid: string | null | undefined, nodeUuid: string | null | undefined) =>
    `${PREFIX_STUDY_SERVER_QUERIES}/v1/studies/${safeEncodeURIComponent(studyUuid)}/nodes/${safeEncodeURIComponent(nodeUuid)}`;

export enum ModificationContainerType {
    GROUP = 'GROUP',
    COMPOSITE = 'COMPOSITE',
}

export type ModificationContainer = {
    id: UUID | null;
    type: ModificationContainerType | null;
};

/** One move of a batch: a missing composite designates the node's own group */
export interface ModificationMoveInfos {
    modificationUuid: UUID;
    targetCompositeUuid?: UUID | null;
    insertBeforeUuid?: UUID | null;
}

export function unshareNetworkModification(
    studyUuid: UUID | null,
    nodeUuid: UUID | null,
    modificationUuid: UUID
): Promise<Response> {
    const url = `${getStudyUrlWithNodeUuid(studyUuid, nodeUuid)}/network-modifications/${safeEncodeURIComponent(modificationUuid)}/unshare`;
    return backendFetch(url, {
        method: 'PUT',
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
        },
    });
}

export function fetchBusBarSectionsForNewCoupler(
    voltageLevelId: string,
    busBarCount: number,
    sectionCount: number,
    switchKindList: string[]
): Promise<string[]> {
    console.info('Fetching bus bar sections ids for voltage level : ', voltageLevelId);
    const urlSearchParams = new URLSearchParams();
    urlSearchParams.append('voltageLevelId', voltageLevelId);
    urlSearchParams.append('busBarCount', String(busBarCount));
    urlSearchParams.append('sectionCount', String(sectionCount));
    switchKindList.forEach((kind) => {
        urlSearchParams.append('switchKindList', kind);
    });

    const url =
        `${PREFIX_STUDY_SERVER_QUERIES}/v1/network-modifications/busbar-sections-for-new-coupler` +
        `?${urlSearchParams.toString()}`;
    console.debug(url);
    return backendFetchJson(url);
}

/** Moves modifications into nodeUuid, all coming from originNodeUuid (defaults to nodeUuid) */
export function moveModifications(
    studyUuid: UUID | null,
    nodeUuid: UUID | undefined,
    modifications: ModificationMoveInfos[],
    originNodeUuid?: UUID
) {
    console.info(`move ${modifications.length} modification(s) to node ${nodeUuid}`);
    const urlSearchParams = originNodeUuid ? `?${new URLSearchParams({ originNodeUuid })}` : '';
    const url = `${getStudyUrlWithNodeUuid(studyUuid, nodeUuid)}/network-modifications/move${urlSearchParams}`;
    console.debug(url);
    return backendFetch(url, {
        method: 'put',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(modifications),
    });
}

const getStudyUrlWithNodeUuidAndRootNetworkUuid = (
    studyUuid: string | null | undefined,
    nodeUuid: string | null | undefined,
    rootNetworkUuid: string | undefined | null
) =>
    `${PREFIX_STUDY_SERVER_QUERIES}/v1/studies/${safeEncodeURIComponent(studyUuid)}/root-networks/${safeEncodeURIComponent(
        rootNetworkUuid
    )}/nodes/${safeEncodeURIComponent(nodeUuid)}`;

/** Activate or deactivate a modification of a study node */
export function setModificationActivation(
    studyUuid: UUID | null,
    nodeUuid: UUID | undefined,
    modificationUuid: UUID | undefined,
    active: boolean
): Promise<Response> {
    if (!modificationUuid) {
        return Promise.reject(new Error('modificationUuid is required'));
    }
    const urlSearchParams = new URLSearchParams({ active: String(active) });
    const url = `${getStudyUrlWithNodeUuid(studyUuid, nodeUuid)}/network-modifications/activation?${urlSearchParams.toString()}`;
    console.debug(url);
    return backendFetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify([modificationUuid]),
    });
}

export function setModificationNameAndDescription(
    studyUuid: UUID | null,
    nodeUuid: UUID | undefined,
    modificationUuid: UUID | undefined,
    metadata: Partial<NetworkModificationMetadata | ComposedModificationMetadata>
): Promise<Response> {
    if (!modificationUuid) {
        return Promise.reject(new Error('modificationUuid is required'));
    }
    const urlSearchParams = new URLSearchParams();
    urlSearchParams.append('uuid', modificationUuid);
    const url = `${getStudyUrlWithNodeUuid(studyUuid, nodeUuid)}/network-modifications/${safeEncodeURIComponent(modificationUuid)}/name-and-description`;
    return backendFetch(url, {
        method: 'PUT',
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(metadata),
    });
}

export function updateModificationApplicabilityByRootNetwork(
    studyUuid: UUID,
    nodeUuid: UUID,
    rootNetworkUuid: UUID,
    modificationUuid: UUID,
    applicable: boolean
) {
    const urlSearchParams = new URLSearchParams({ applicable: String(applicable) });
    const url = `${getStudyUrlWithNodeUuidAndRootNetworkUuid(studyUuid, nodeUuid, rootNetworkUuid)}/network-modifications/root-network-applicability?${urlSearchParams.toString()}`;
    console.debug(url);
    return backendFetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify([modificationUuid]),
    });
}
