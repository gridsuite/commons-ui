/**
 * Copyright (c) 2023, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import React, { ComponentType, ReactNode, useCallback, useState } from 'react';
import { Grid } from '@mui/material';
import { CustomHeaderProps } from 'ag-grid-react';
import { CustomAggridSort } from './custom-aggrid-sort';
import { CustomMenu, CustomMenuProps } from './custom-aggrid-menu';
import { MuiStyles } from '../../../utils';
import { CustomAggridFilterParams, SortParams } from './custom-aggrid-types';
import { useCustomAggridSort } from './hooks/use-custom-aggrid-sort';
import { CustomAggridFilter } from './custom-aggrid-filters/custom-aggrid-filter';

const styles = {
    displayName: {
        minWidth: 0,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
    },
    // icons keep their size, only the name is truncated when the column is too narrow
    titleAdornment: {
        display: 'flex',
        alignItems: 'center',
        gap: 0.5,
        ml: 0.5,
        flexShrink: 0,
    },
    sortIcon: {
        flexShrink: 0,
    },
    titleContainer: {
        minWidth: 0,
    },
    actions: {
        flex: '0 0 auto',
        flexWrap: 'nowrap',
        alignItems: 'center',
    },
} as const satisfies MuiStyles;

interface CustomHeaderComponentProps<F extends CustomAggridFilterParams, T> extends CustomHeaderProps {
    displayName: string;
    sortParams?: SortParams;
    menu?: CustomMenuProps<T>;
    forceDisplayFilterIcon: boolean;
    filterComponent: ComponentType<F>;
    filterComponentParams: F;
    // displayed right after the column name
    titleAdornment?: ReactNode;
}

export function CustomHeaderComponent<F extends CustomAggridFilterParams, T>({
    column,
    displayName,
    sortParams,
    menu,
    forceDisplayFilterIcon,
    filterComponent,
    filterComponentParams,
    api,
    titleAdornment,
}: CustomHeaderComponentProps<F, T>) {
    const [isHoveringColumnHeader, setIsHoveringColumnHeader] = useState(false);

    const { handleSortChange } = useCustomAggridSort(column.getId(), sortParams, api);
    const isSortable = !!sortParams;
    const handleClickHeader = () => {
        handleSortChange();
    };

    const handleCloseFilter = () => {
        setIsHoveringColumnHeader(false);
    };

    const handleMouseEnter = useCallback(() => {
        setIsHoveringColumnHeader(true);
    }, []);

    const handleMouseLeave = useCallback(() => {
        setIsHoveringColumnHeader(false);
    }, []);

    return (
        <Grid container onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} sx={{ width: '100%' }}>
            <Grid
                container
                wrap="nowrap"
                sx={{
                    alignItems: 'center',
                    width: '100%',
                }}
            >
                <Grid
                    container
                    sx={{
                        flexBasis: forceDisplayFilterIcon ? 'auto' : '100%',
                        cursor: isSortable ? 'pointer' : 'default',
                        ...styles.titleContainer,
                        flex: forceDisplayFilterIcon ? '0 1 auto' : undefined,
                    }}
                >
                    <Grid
                        container
                        sx={{
                            overflow: 'hidden',
                            minWidth: 0,
                        }}
                        onClick={handleClickHeader}
                    >
                        <Grid container wrap="nowrap" sx={{ alignItems: 'center' }}>
                            <Grid sx={styles.displayName}>{displayName}</Grid>
                            {titleAdornment && <Grid sx={styles.titleAdornment}>{titleAdornment}</Grid>}
                            {sortParams && (
                                <Grid sx={styles.sortIcon}>
                                    <CustomAggridSort
                                        colId={column.getId()}
                                        sortParams={sortParams}
                                        isHoveringColumnHeader={isHoveringColumnHeader}
                                    />
                                </Grid>
                            )}
                        </Grid>
                    </Grid>
                </Grid>
                <Grid container sx={styles.actions}>
                    {filterComponent && (
                        <CustomAggridFilter
                            filterComponent={filterComponent}
                            filterComponentParams={{ ...filterComponentParams, colId: column.getId(), api }}
                            isHoveringColumnHeader={isHoveringColumnHeader}
                            forceDisplayFilterIcon={forceDisplayFilterIcon}
                            handleCloseFilter={handleCloseFilter}
                        />
                    )}
                    {menu && <CustomMenu {...menu} />}
                </Grid>
            </Grid>
        </Grid>
    );
}
