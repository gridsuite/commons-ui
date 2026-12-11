/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import type { ReactNode } from 'react';
import type { FieldValues } from 'react-hook-form';
import { FieldConstants } from '../../../utils';

export interface CsvProps {
    fileName: string;
    language?: string;
    getTableData?: () => unknown[];
    extraButtons?: ReactNode;
    hasTableData?: boolean;
}

export const findRowIndexByUuid = (rows: FieldValues[] | undefined, rowData: FieldValues | undefined) =>
    (rows ?? []).findIndex(
        (row) => row[FieldConstants.AG_GRID_ROW_UUID] === rowData?.[FieldConstants.AG_GRID_ROW_UUID]
    );
