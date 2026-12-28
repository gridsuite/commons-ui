/**
 * Copyright (c) 2024, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { isNumber } from 'mathjs';
import { countDecimalPlaces, countDecimalPlacesFromString } from '../../../../../utils/rounding';
import {
    FilterConfig,
    FilterDataTypes,
    FilterNumberComparators,
    FilterRange,
    isFilterRange,
    isIncompleteRange,
    UndisplayedFilterNumberComparators,
} from '../../custom-aggrid-types';

/**
 * Compute the tolerance that should be applied when comparing filter values to database values
 * @param value value entered in the filter
 */
export const computeTolerance = (value: unknown) => {
    if (!value) {
        return 0;
    }
    let decimalPrecision: number;
    // the reference for the comparison is the number of digits after the decimal point in 'value'
    // extra digits are ignored, but the user may add '0's after the decimal point in order to get a better precision
    if (isNumber(value)) {
        decimalPrecision = countDecimalPlaces(value);
    } else {
        decimalPrecision = countDecimalPlacesFromString(value as string);
    }
    // tolerance is multiplied by 0.5 to simulate the fact that the database value is rounded (in the front, from the user viewpoint)
    // more than 13 decimal after dot will likely cause rounding errors due to double precision
    return (1 / 10 ** decimalPrecision) * 0.5;
};

const rangeToConditions = (filter: FilterConfig, range: FilterRange, tolerance?: number): FilterConfig[] => {
    if (isIncompleteRange(range)) {
        return [];
    }
    const { min, max } = range;
    // in case the user entered min > max, we swap them
    const [lower, upper] = parseFloat(min) <= parseFloat(max) ? [min, max] : [max, min];
    // it's either BETWEEN or NOT_IN
    const isBetween = filter.type === FilterNumberComparators.BETWEEN;
    // the direction for the min bound is always -1 and for the max bound 1
    const toCondition = (bound: string, type: string, direction: 1 | -1): FilterConfig => {
        const boundTolerance = tolerance ?? computeTolerance(bound);
        return { ...filter, type, originalType: filter.type, value: parseFloat(bound) + direction * boundTolerance };
    };
    return [
        toCondition(
            lower,
            isBetween ? FilterNumberComparators.GREATER_THAN_OR_EQUAL : UndisplayedFilterNumberComparators.LESS_THAN,
            -1
        ),
        toCondition(
            upper,
            isBetween ? FilterNumberComparators.LESS_THAN_OR_EQUAL : UndisplayedFilterNumberComparators.GREATER_THAN,
            1
        ),
    ];
};

export const addToleranceToFilter = (
    filters: FilterConfig[],
    tolerance: number | undefined = undefined
): FilterConfig[] => {
    let finalTolerance: number;
    if (tolerance !== undefined) {
        finalTolerance = tolerance;
    }
    return filters
        .map((filter): FilterConfig | FilterConfig[] => {
            if (filter.dataType === FilterDataTypes.NUMBER && isFilterRange(filter.value)) {
                return rangeToConditions(filter, filter.value, tolerance);
            }
            // Attempt to convert filter value to a number if it's a string, otherwise keep it as is
            const valueAsNumber = typeof filter.value === 'string' ? parseFloat(filter.value) : filter.value;
            // If the value is successfully converted to a number, apply tolerance adjustments
            if (
                typeof valueAsNumber === 'number' &&
                !Number.isNaN(valueAsNumber) &&
                filter.dataType === FilterDataTypes.NUMBER
            ) {
                if (tolerance === undefined) {
                    // better to use the string value (filter.value) in order not to lose the decimal precision for values like 420.0000000
                    finalTolerance = computeTolerance(filter.value);
                }

                // Depending on the filter type, adjust the filter value by adding or subtracting the tolerance
                switch (filter.type) {
                    // Creates two conditions to test we are not in [value-tolerance..value+tolerance] (handles rounded decimal precision)
                    case FilterNumberComparators.NOT_EQUAL:
                        return [
                            {
                                ...filter,
                                type: UndisplayedFilterNumberComparators.GREATER_THAN,
                                originalType: filter.type,
                                value: valueAsNumber + finalTolerance,
                            },
                            {
                                ...filter,
                                type: UndisplayedFilterNumberComparators.LESS_THAN,
                                originalType: filter.type,
                                value: valueAsNumber - finalTolerance,
                            },
                        ];
                    case FilterNumberComparators.EQUALS:
                        return [
                            {
                                ...filter,
                                type: FilterNumberComparators.GREATER_THAN_OR_EQUAL,
                                originalType: filter.type,
                                value: valueAsNumber - finalTolerance,
                            },
                            {
                                ...filter,
                                type: FilterNumberComparators.LESS_THAN_OR_EQUAL,
                                originalType: filter.type,
                                value: valueAsNumber + finalTolerance,
                            },
                        ];
                    case FilterNumberComparators.LESS_THAN_OR_EQUAL:
                        // Adjust the value upwards by the tolerance
                        return {
                            ...filter,
                            value: valueAsNumber + finalTolerance,
                        };
                    case FilterNumberComparators.GREATER_THAN_OR_EQUAL:
                        return {
                            ...filter,
                            value: valueAsNumber - finalTolerance,
                        };
                    default:
                        return filter;
                }
            }
            return filter;
        })
        .flat(); // Flatten the array in case any filters were expanded into multiple conditions
};
