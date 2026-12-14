/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

export interface SinglePccMinResultInfos {
    singlePccMinResultUuid: string;
    busId: string;
    voltageLevelId?: string;
    limitingEquipment: string;
    pccMinTri: number;
    iccMinTri: number;
    r: number;
    x: number;
}
