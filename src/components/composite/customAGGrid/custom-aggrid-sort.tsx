/**
 * Copyright (c) 2024, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { IconButton } from '@mui/material';
import { ArrowDownward, ArrowUpward } from '@mui/icons-material';
import React from 'react';
import { MuiStyles } from '../../../utils';
import { SortParams, SortWay } from './custom-aggrid-types';
import { useCustomAggridSort } from './hooks/use-custom-aggrid-sort';

const styles = {
    iconSize: {
        fontSize: '1rem',
    },
} as const satisfies MuiStyles;

interface CustomAggridSortProps {
    colId: string;
    sortParams: SortParams;
    isHoveringColumnHeader: boolean;
}

export function CustomAggridSort({ colId, sortParams, isHoveringColumnHeader }: CustomAggridSortProps) {
    const { columnSort, handleSortChange } = useCustomAggridSort(colId, sortParams);
    const handleClick = () => {
        handleSortChange();
    };
    const isColumnSorted = !!columnSort;

    return (
        <>
            {isColumnSorted && (
                <IconButton size="small" onClick={handleClick}>
                    {columnSort.sort === SortWay.ASC ? (
                        <ArrowUpward sx={styles.iconSize} />
                    ) : (
                        <ArrowDownward sx={styles.iconSize} />
                    )}
                </IconButton>
            )}
            {isHoveringColumnHeader && !isColumnSorted && (
                <IconButton size="small" onClick={handleClick}>
                    {/* Aggrid icon used for equivalent behaviour */}
                    <span className="ag-icon ag-icon-none" />
                </IconButton>
            )}
        </>
    );
}
