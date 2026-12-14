/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { FilterDataTypes, FilterNumberComparators, FilterTextComparators } from './custom-aggrid-types';

export const textFilterParams = {
    dataType: FilterDataTypes.TEXT,
    comparators: [FilterTextComparators.STARTS_WITH, FilterTextComparators.CONTAINS],
};

export const numericFilterParams = {
    dataType: FilterDataTypes.NUMBER,
    comparators: [
        FilterNumberComparators.EQUALS,
        FilterNumberComparators.NOT_EQUAL,
        FilterNumberComparators.LESS_THAN_OR_EQUAL,
        FilterNumberComparators.GREATER_THAN_OR_EQUAL,
    ],
};
