/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import type { DisplayedColumnsChangedEvent, GridReadyEvent } from 'ag-grid-community';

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

export interface PccMinResultTableProps {
    result: SinglePccMinResultInfos[] | undefined;
    isFetching: boolean;
    computationStatus: string;
    hasColumnFilters: boolean;
    onVoltageLevelClick?: (voltageLevelId: string) => void;
    onCsvHeadersChange: (headers: string[]) => void;
    onCsvButtonDisabledChange: (disabled: boolean) => void;
    onGridReady: (event: GridReadyEvent) => void;
    onDisplayedColumnsChanged?: (event: DisplayedColumnsChangedEvent) => void;
}

export interface PccMinResultViewProps extends PccMinResultTableProps {
    pagination: import('../common/types').ResultsPaginationInput;
    customTablePaginationProps?: Record<string, unknown>;
}
