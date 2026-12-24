/**
 * Copyright (c) 2024, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import React, { MouseEventHandler } from 'react';
import { Badge, Grid, IconButton } from '@mui/material';
import { FilterAlt } from '@mui/icons-material';
import { isNonEmptyStringOrArray, MuiStyles } from '../../../../utils';
import { FilterTextComparators, isFilterRange, isIncompleteRange } from '../custom-aggrid-types';

const styles = {
    iconSize: { fontSize: '1rem' },
    gridRoot: { overflow: 'visible' },
} as const satisfies MuiStyles;

interface CustomFilterIconProps {
    handleShowFilter: MouseEventHandler<HTMLButtonElement> | undefined;
    selectedFilterData: unknown;
    selectedFilterComparator?: string;
}

export function CustomFilterIcon({
    handleShowFilter,
    selectedFilterData,
    selectedFilterComparator,
}: CustomFilterIconProps) {
    // a filter is active if it has data or if it's using IS_EMPTY or IS_NOT_EMPTY comparators
    // it needs both values if it's a range comparator such as BETWEEN and NOT_IN
    const isFilterActive =
        selectedFilterData !== undefined &&
        selectedFilterData !== null &&
        (isNonEmptyStringOrArray(selectedFilterData) ||
            selectedFilterComparator === FilterTextComparators.IS_EMPTY ||
            selectedFilterComparator === FilterTextComparators.IS_NOT_EMPTY ||
            (isFilterRange(selectedFilterData) && !isIncompleteRange(selectedFilterData)));

    return (
        <Grid sx={styles.gridRoot}>
            <Grid>
                <IconButton size="small" onClick={handleShowFilter}>
                    <Badge color="secondary" variant={isFilterActive ? 'dot' : undefined} invisible={!isFilterActive}>
                        <FilterAlt sx={styles.iconSize} />
                    </Badge>
                </IconButton>
            </Grid>
        </Grid>
    );
}
