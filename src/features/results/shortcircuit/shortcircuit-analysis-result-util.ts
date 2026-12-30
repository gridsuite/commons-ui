/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { IntlShape } from 'react-intl';
import { ColDef, ValueFormatterParams, ValueGetterParams } from 'ag-grid-community';
import { kiloUnitToUnit, unitToKiloUnit } from '../../../utils';
import {
    ColumnContext,
    CustomAggridAutocompleteFilter,
    CustomAggridComparatorFilter,
    FilterConfig,
    FilterDataTypes,
    FilterParams,
    makeAgGridCustomHeaderColumn,
    numericFilterParams,
    SortParams,
    textFilterParams,
} from '../../../components/composite/customAGGrid';
import { createMultiEnumFilterParams } from '../common/utils';
import { ShortCircuitAnalysisType } from './shortcircuit-analysis-result.type';
import { FilterEnumsType } from './shortcircuit-analysis-result-table';

export const ALL_BUSES = 'allBuses';
export const ONE_BUS = 'oneBus';

export const FROM_COLUMN_TO_FIELD: Record<string, string> = {
    elementId: 'fault.id',
    voltageLevel: 'fault.voltageLevelId',
    faultType: 'fault.faultType',
    connectableId: 'feederResults.connectableId',
    current: 'current',
    limitType: 'firstLimitViolation.limitType',
    limitMin: 'ipMin',
    limitMax: 'ipMax',
    deltaCurrentIpMin: 'deltaCurrentIpMin',
    deltaCurrentIpMax: 'deltaCurrentIpMax',
    shortCircuitPower: 'shortCircuitPower',
};

// When we filter / sort the 'current' column in one bus,
// it's actually the 'fortescueCurrent.positiveMagnitude' field in the back-end
export const FROM_COLUMN_TO_FIELD_ONE_BUS: Record<string, string> = {
    ...FROM_COLUMN_TO_FIELD,
    connectableId: 'connectableId',
    current: 'fortescueCurrent.positiveMagnitude',
    side: 'side',
};

export const mappingTabs = (analysisType: ShortCircuitAnalysisType): string => {
    switch (analysisType) {
        case ShortCircuitAnalysisType.ONE_BUS:
            return ONE_BUS;
        case ShortCircuitAnalysisType.ALL_BUSES:
            return ALL_BUSES;
        default:
            return '';
    }
};

export const convertFilterValues = (filterSelector: FilterConfig[]) => {
    return filterSelector.map((filter) => {
        switch (filter.column) {
            case 'current':
            case 'deltaCurrentIpMax':
            case 'deltaCurrentIpMin':
            case 'limitMin':
            case 'limitMax':
                return {
                    ...filter,
                    value: kiloUnitToUnit(Number(filter.value)),
                    tolerance: kiloUnitToUnit(Number(filter.tolerance)),
                };
            default:
                return filter;
        }
    });
};

export function getShortCircuitResultColumns(
    intl: IntlShape,
    analysisType: ShortCircuitAnalysisType,
    tableSort: string,
    tableFilter: string,
    filterEnums: FilterEnumsType,
    voltageLevelIdRenderer: ColDef['cellRenderer']
) {
    const getEnumLabel = (value: string) =>
        value
            ? intl.formatMessage({
                  id: value,
                  defaultMessage: value,
              })
            : '';

    const isAllBusesAnalysisType = analysisType === ShortCircuitAnalysisType.ALL_BUSES;

    const onlyIfIsAllBuses = <T>(data: T, defaultData: T | undefined = {} as T) =>
        isAllBusesAnalysisType ? data : defaultData;

    const onlyIfIsOneBus = <T>(data: T, defaultData: T | undefined = {} as T) =>
        !isAllBusesAnalysisType ? data : defaultData;

    const sortParams: SortParams = {
        table: tableSort,
        tab: mappingTabs(analysisType),
    };

    const filterParams: FilterParams = {
        type: tableFilter,
        tab: mappingTabs(analysisType),
    };

    const inputFilterParams = (
        field: string,
        filterDefinition: Pick<
            Required<ColumnContext>['filterComponentParams']['filterParams'],
            'dataType' | 'comparators'
        >
    ) => {
        return {
            filterComponent: CustomAggridComparatorFilter,
            filterComponentParams: {
                filterParams: {
                    ...filterDefinition,
                    ...filterParams,
                },
            },
        };
    };

    const autocompleteFilterParams = (colId: string) => {
        return {
            filterComponent: CustomAggridAutocompleteFilter,
            filterComponentParams: {
                filterParams: {
                    dataType: FilterDataTypes.TEXT,
                    ...filterParams,
                },
                options: filterEnums[colId] ?? [],
                getOptionLabel: getEnumLabel,
            },
        };
    };

    return [
        {
            ...makeAgGridCustomHeaderColumn({
                headerName: intl.formatMessage({ id: 'IDNode' }),
                colId: 'elementId',
                field: 'elementId',
                context: {
                    ...onlyIfIsAllBuses({ sortParams, ...inputFilterParams('elementId', textFilterParams) }),
                },
            }),
            minWidth: 180,
        },
        makeAgGridCustomHeaderColumn({
            headerName: intl.formatMessage({ id: 'busVoltageLevel' }),
            colId: 'voltageLevel',
            field: 'voltageLevel',
            cellRenderer: voltageLevelIdRenderer ?? undefined,
            context: {
                ...onlyIfIsAllBuses({ sortParams, ...inputFilterParams('voltageLevel', textFilterParams) }),
            },
        }),
        makeAgGridCustomHeaderColumn({
            headerName: intl.formatMessage({ id: 'Type' }),
            colId: 'faultType',
            field: 'faultType',
            filterParams: createMultiEnumFilterParams,
            context: {
                ...onlyIfIsAllBuses({ sortParams, ...autocompleteFilterParams('faultType') }),
            },
            valueGetter: (value: ValueGetterParams) => value.data.faultType,
            valueFormatter: (params: ValueFormatterParams) => getEnumLabel(params.value),
        }),
        makeAgGridCustomHeaderColumn({
            headerName: intl.formatMessage({ id: 'Feeders' }),
            colId: 'connectableId',
            field: 'connectableId',
            context: {
                sortParams: onlyIfIsAllBuses({ ...sortParams, isChildren: true }, sortParams),
                ...inputFilterParams('connectableId', textFilterParams),
            },
        }),
        makeAgGridCustomHeaderColumn({
            headerName: intl.formatMessage({ id: 'IscKA' }),
            colId: 'current',
            field: 'current',
            context: {
                numeric: true,
                fractionDigits: 2,
                sortParams,
                ...inputFilterParams('current', numericFilterParams),
            },
            valueGetter: (params: ValueGetterParams) => unitToKiloUnit(params.data?.current),
        }),
        makeAgGridCustomHeaderColumn({
            headerName: intl.formatMessage({ id: 'Side' }),
            colId: 'side',
            field: 'side',
            hide: isAllBusesAnalysisType,
            filterParams: createMultiEnumFilterParams,
            context: {
                ...onlyIfIsOneBus({ sortParams, ...autocompleteFilterParams('side') }),
            },
            valueGetter: (value: ValueGetterParams) => value.data.side,
            valueFormatter: (params: ValueFormatterParams) => getEnumLabel(params.value),
        }),
        {
            ...makeAgGridCustomHeaderColumn({
                headerName: intl.formatMessage({ id: 'LimitType' }),
                colId: 'limitType',
                field: 'limitType',
                filterParams: createMultiEnumFilterParams,
                context: {
                    ...onlyIfIsAllBuses({ sortParams, ...autocompleteFilterParams('limitType') }),
                },
                valueGetter: (value: ValueGetterParams) => value.data.limitType,
                valueFormatter: (params: ValueFormatterParams) => getEnumLabel(params.value),
            }),
            minWidth: 150,
        },
        makeAgGridCustomHeaderColumn({
            headerName: intl.formatMessage({ id: 'IscMinKA' }),
            colId: 'limitMin',
            field: 'limitMin',
            context: {
                numeric: true,
                fractionDigits: 2,
                ...onlyIfIsAllBuses({ sortParams, ...inputFilterParams('limitMin', numericFilterParams) }),
            },
            valueGetter: (params: ValueGetterParams) => unitToKiloUnit(params.data?.limitMin),
        }),
        makeAgGridCustomHeaderColumn({
            headerName: intl.formatMessage({ id: 'IscMaxKA' }),
            colId: 'limitMax',
            field: 'limitMax',
            context: {
                numeric: true,
                fractionDigits: 2,
                ...onlyIfIsAllBuses({ sortParams, ...inputFilterParams('limitMax', numericFilterParams) }),
            },
            valueGetter: (params: ValueGetterParams) => unitToKiloUnit(params.data?.limitMax),
        }),
        makeAgGridCustomHeaderColumn({
            headerName: intl.formatMessage({ id: 'PscMVA' }),
            colId: 'shortCircuitPower',
            field: 'shortCircuitPower',
            context: {
                numeric: true,
                fractionDigits: 2,
                ...onlyIfIsAllBuses({ sortParams, ...inputFilterParams('shortCircuitPower', numericFilterParams) }),
            },
        }),
        {
            ...makeAgGridCustomHeaderColumn({
                headerName: intl.formatMessage({ id: 'deltaCurrentIpMin' }),
                colId: 'deltaCurrentIpMin',
                field: 'deltaCurrentIpMin',
                context: {
                    numeric: true,
                    fractionDigits: 2,
                    ...onlyIfIsAllBuses({
                        sortParams,
                        ...inputFilterParams('deltaCurrentIpMin', numericFilterParams),
                    }),
                },
                valueGetter: (params: ValueGetterParams) => unitToKiloUnit(params.data?.deltaCurrentIpMin),
            }),
            minWidth: 180,
        },
        {
            ...makeAgGridCustomHeaderColumn({
                headerName: intl.formatMessage({ id: 'deltaCurrentIpMax' }),
                colId: 'deltaCurrentIpMax',
                field: 'deltaCurrentIpMax',
                context: {
                    numeric: true,
                    fractionDigits: 2,
                    ...onlyIfIsAllBuses({
                        sortParams,
                        ...inputFilterParams('deltaCurrentIpMax', numericFilterParams),
                    }),
                },
                valueGetter: (params: ValueGetterParams) => unitToKiloUnit(params.data?.deltaCurrentIpMax),
            }),
            minWidth: 180,
        },
        {
            field: 'linkedElementId',
            hide: true,
        },
    ];
}
