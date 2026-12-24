/**
 * Copyright (c) 2024, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { IconButton, Stack } from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import { CustomAggridComparatorSelector } from './custom-aggrid-comparator-selector';
import { CustomAggridTextFilter } from './custom-aggrid-text-filter';
import {
    CustomAggridFilterParams,
    FilterTextComparators,
    isFilterRange,
    isRangeComparator,
} from '../custom-aggrid-types';
import { useCustomAggridComparatorFilter } from './hooks';
import { countDecimalPlacesFromString } from '../../../../utils/rounding';

export function CustomAggridComparatorFilter({ colId, filterParams }: CustomAggridFilterParams) {
    const {
        selectedFilterData,
        selectedFilterComparator,
        decimalAfterDot,
        isNumberInput,
        handleFilterComparatorChange,
        handleFilterTextChange,
        handleClearFilter,
        handleRangeChange,
    } = useCustomAggridComparatorFilter(colId, filterParams);

    const {
        comparators = [], // used for text filter as a UI type (examples: contains, startsWith..)
    } = filterParams;

    const isComparatorWithoutValue =
        selectedFilterComparator === FilterTextComparators.IS_EMPTY ||
        selectedFilterComparator === FilterTextComparators.IS_NOT_EMPTY;

    const isComparorWithTwoValues = isRangeComparator(selectedFilterComparator);

    return (
        <Stack
            sx={{
                gap: 0.8,
                padding: '8px',
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <div style={{ flex: 1 }}>
                    <CustomAggridComparatorSelector
                        value={selectedFilterComparator}
                        onChange={handleFilterComparatorChange}
                        options={comparators}
                    />
                </div>
                {/* we add a close icon to clear the comparator IS_EMPTY or IS_NOT_EMPTY */}
                {isComparatorWithoutValue && selectedFilterData !== undefined && (
                    <IconButton size="small" onClick={handleClearFilter}>
                        <CloseIcon />
                    </IconButton>
                )}
            </div>

            {isComparorWithTwoValues && (
                <Stack direction="row" sx={{ alignItems: 'flex-start', gap: 0.5, width: '250px' }}>
                    {(['min', 'max'] as const).map((bound) => {
                        const value = isFilterRange(selectedFilterData) ? selectedFilterData[bound] : '';
                        return (
                            <CustomAggridTextFilter
                                key={bound}
                                value={value}
                                onChange={handleRangeChange(bound)}
                                isNumberInput
                                decimalAfterDot={countDecimalPlacesFromString(value)}
                                placeholder={bound === 'min' ? 'Min' : 'Max'}
                                sx={{ minWidth: 0, maxWidth: '100%' }}
                            />
                        );
                    })}
                    {selectedFilterData !== undefined && (
                        <IconButton size="small" onClick={handleClearFilter} aria-label="clear filter">
                            <CloseIcon />
                        </IconButton>
                    )}
                </Stack>
            )}
            {!isComparatorWithoutValue && !isComparorWithTwoValues && (
                <CustomAggridTextFilter
                    value={selectedFilterData}
                    onChange={handleFilterTextChange}
                    onClear={handleClearFilter}
                    isNumberInput={isNumberInput}
                    decimalAfterDot={decimalAfterDot}
                />
            )}
        </Stack>
    );
}
