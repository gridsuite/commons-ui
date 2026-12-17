/**
 * Copyright (c) 2025, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { FieldErrors, useForm, UseFormReturn } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { type ObjectSchema } from 'yup';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { UUID } from 'node:crypto';
import {
    ComputingType,
    ElementType,
    FactorsCount,
    FieldConstants,
    mapSensitivityAnalysisParameters,
    SensitivityAnalysisParametersInfosEnriched,
    snackWithFallback,
    UseParametersBackendReturnProps,
} from '../../../utils';
import {
    filterSensiParameterRows,
    getFormSchema,
    getSensiHvdcformatNewParams,
    getSensiInjectionsformatNewParams,
    getSensiInjectionsSetformatNewParams,
    getSensiNodesformatNewParams,
    getSensiPstformatNewParams,
    SensitivityAnalysisParametersFormSchema,
} from './utils';
import {
    ANGLE_FLOW_SENSITIVITY_VALUE_THRESHOLD,
    DEFAULT_FACTOR_COUNT,
    DISTRIBUTION_TYPE,
    EQUIPMENTS_IN_VOLTAGE_REGULATION,
    FLOW_FLOW_SENSITIVITY_VALUE_THRESHOLD,
    FLOW_VOLTAGE_SENSITIVITY_VALUE_THRESHOLD,
    HVDC_LINES,
    INJECTIONS,
    MAX_RESULTS_COUNT,
    MAX_VARIABLES_COUNT,
    MONITORED_BRANCHES,
    PARAMETER_SENSI_HVDC,
    PARAMETER_SENSI_INJECTION,
    PARAMETER_SENSI_INJECTIONS_SET,
    PARAMETER_SENSI_NODES,
    PARAMETER_SENSI_PST,
    PSTS,
    SENSITIVITY_TYPE,
    SUPERVISED_VOLTAGE_LEVELS,
} from './constants';
import {
    getSensitivityAnalysisFactorsCount,
    setSensitivityAnalysisParameters,
} from '../../../services/sensitivity-analysis';
import { DEFAULT_TIMEOUT_MS, IGNORE_SIGNAL } from '../../../services';
import { updateParametersElement } from '../common/update-parameters-element';
import { useSnackMessage, useTabs, UseTabsReturn } from '../../../hooks';
import { getNameElementEditorEmptyFormData } from '../../../components/ui/dialogs/name-element-editor';
import { BuildStatus } from '../../node';
import { CONTINGENCIES, PROVIDER } from '../common/constants';
import { ACTIVATED } from '../common/parameter-table-field';
import {
    SENSI_BRANCHES_TAB_FIELDS,
    SENSI_TAB_FIELDS,
    SensiBranchesTabValues,
    SensiTabValues,
} from './columns-definitions';

export interface UseSensitivityAnalysisParametersReturn {
    formMethods: UseFormReturn<any>;
    formSchema: ObjectSchema<any>;
    formattedProviders: { id: string; label: string }[];
    fromSensitivityAnalysisParamsDataToFormValues: (parameters: SensitivityAnalysisParametersInfosEnriched) => any;
    formatNewParams: (formData: Record<string, any>) => SensitivityAnalysisParametersInfosEnriched;
    params: SensitivityAnalysisParametersInfosEnriched | null;
    paramsFormInitialized: boolean;
    isStudyLinked: boolean;
    onSaveInline: (formData: Record<string, any>) => void;
    onSaveDialog: (formData: Record<string, any>) => void;
    isMaxResultsReached: boolean;
    isMaxVariablesReached: boolean;
    isLoading: boolean;
    onFormChanged: () => void;
    emptyFormData: Record<string, unknown>;
    factorsCount: FactorsCount;
    resetFactorsCount: () => void;
    onValidationError: (errors: FieldErrors) => void;
    useSensiTabsReturn: UseSensiTabsReturn;
}

export interface UseSensiTabsReturn {
    useTabsReturn: UseTabsReturn<SensiTabValues>;
    useSubTabsReturn: UseTabsReturn<SensiBranchesTabValues>;
}

type UseSensitivityAnalysisParametersFormProps =
    | {
          name: string;
          description: string | null;
          studyUuid: null;
          currentNodeUuid: null;
          currentRootNetworkUuid: null;
          parametersBackend: UseParametersBackendReturnProps<ComputingType.SENSITIVITY_ANALYSIS>;
          parametersUuid: UUID;
          globalBuildStatus: BuildStatus | undefined;
          isRootNode: boolean;
      }
    | {
          name: null;
          description: null;
          studyUuid: UUID | null;
          currentNodeUuid: UUID | null;
          currentRootNetworkUuid: UUID | null;
          parametersBackend: UseParametersBackendReturnProps<ComputingType.SENSITIVITY_ANALYSIS>;
          parametersUuid: null;
          globalBuildStatus: BuildStatus | undefined;
          isRootNode: boolean;
      };

export const useSensitivityAnalysisParametersForm = ({
    studyUuid,
    currentNodeUuid,
    currentRootNetworkUuid,
    parametersBackend,
    parametersUuid,
    name,
    description,
    globalBuildStatus,
    isRootNode,
}: UseSensitivityAnalysisParametersFormProps): UseSensitivityAnalysisParametersReturn => {
    const { providers, params, updateParameters } = parametersBackend;
    const { snackError } = useSnackMessage();
    const [factorsCount, setFactorsCount] = useState<FactorsCount>(DEFAULT_FACTOR_COUNT);
    const [factorCountRefreshTrigger, setFactorCountRefreshTrigger] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [paramsFormInitialized, setParamsFormInitialized] = useState(false);

    const emptyFormData = useMemo(() => {
        return {
            ...getNameElementEditorEmptyFormData(name, description),
            [PROVIDER]: '',
            [FLOW_FLOW_SENSITIVITY_VALUE_THRESHOLD]: 0,
            [ANGLE_FLOW_SENSITIVITY_VALUE_THRESHOLD]: 0,
            [FLOW_VOLTAGE_SENSITIVITY_VALUE_THRESHOLD]: 0,
            [PARAMETER_SENSI_INJECTIONS_SET]: [],
            [PARAMETER_SENSI_INJECTION]: [],
            [PARAMETER_SENSI_HVDC]: [],
            [PARAMETER_SENSI_PST]: [],
            [PARAMETER_SENSI_NODES]: [],
        };
    }, [description, name]);

    const isStudyLinked = useMemo(() => {
        return studyUuid !== null && currentNodeUuid !== null && currentRootNetworkUuid !== null;
    }, [currentNodeUuid, currentRootNetworkUuid, studyUuid]);

    const formSchema = useMemo(() => {
        return getFormSchema(name);
    }, [name]);

    const formMethods = useForm({
        defaultValues: emptyFormData,
        resolver: yupResolver(formSchema),
    });

    const { reset, getValues } = formMethods;

    const useTabsReturn = useTabs<SensiTabValues>({
        defaultTab: SensiTabValues.SensitivityBranches,
        errors: formMethods.formState.errors,
        tabFields: SENSI_TAB_FIELDS,
    });

    const useSubTabsReturn = useTabs<SensiBranchesTabValues>({
        defaultTab: SensiBranchesTabValues.SensiInjectionsSet,
        errors: formMethods.formState.errors,
        tabFields: SENSI_BRANCHES_TAB_FIELDS,
    });

    const useSensiTabsReturn = useMemo(
        () => ({
            useTabsReturn,
            useSubTabsReturn,
        }),
        [useTabsReturn, useSubTabsReturn]
    );

    const onError = useCallback(
        (errors: FieldErrors) => {
            useTabsReturn.onError(errors);
            useSubTabsReturn.onError(errors);
        },
        [useTabsReturn, useSubTabsReturn]
    );

    const formattedProviders = Object.keys(providers).map((key) => ({
        id: key,
        label: providers[key],
    }));

    const formatNewParams = useCallback((newParams: Record<string, any>) => {
        return {
            [PROVIDER]: newParams[PROVIDER],
            [FLOW_FLOW_SENSITIVITY_VALUE_THRESHOLD]: newParams[FLOW_FLOW_SENSITIVITY_VALUE_THRESHOLD],
            [ANGLE_FLOW_SENSITIVITY_VALUE_THRESHOLD]: newParams[ANGLE_FLOW_SENSITIVITY_VALUE_THRESHOLD],
            [FLOW_VOLTAGE_SENSITIVITY_VALUE_THRESHOLD]: newParams[FLOW_VOLTAGE_SENSITIVITY_VALUE_THRESHOLD],
            ...getSensiInjectionsSetformatNewParams(newParams as SensitivityAnalysisParametersFormSchema),
            ...getSensiInjectionsformatNewParams(newParams as SensitivityAnalysisParametersFormSchema),
            ...getSensiHvdcformatNewParams(newParams as SensitivityAnalysisParametersFormSchema),
            ...getSensiPstformatNewParams(newParams as SensitivityAnalysisParametersFormSchema),
            ...getSensiNodesformatNewParams(newParams as SensitivityAnalysisParametersFormSchema),
        };
    }, []);

    const resetFactorsCount = useCallback(() => {
        setIsLoading(false);
        setFactorsCount(DEFAULT_FACTOR_COUNT);
    }, []);

    useEffect(() => {
        let active = true;
        if (!currentNodeUuid || !currentRootNetworkUuid || !paramsFormInitialized) {
            // return a no-op cleanup function to ignore eslint consistent-return
            return () => {};
        }

        if (globalBuildStatus === BuildStatus.NOT_BUILT || globalBuildStatus === BuildStatus.BUILDING || isRootNode) {
            setFactorsCount(DEFAULT_FACTOR_COUNT);
            return () => {};
        }

        const formValues = getValues();
        const filteredInjectionsSet = filterSensiParameterRows(formValues[PARAMETER_SENSI_INJECTIONS_SET]);
        const filteredInjection = filterSensiParameterRows(formValues[PARAMETER_SENSI_INJECTION]);
        const filteredHvdc = filterSensiParameterRows(formValues[PARAMETER_SENSI_HVDC]);
        const filteredPst = filterSensiParameterRows(formValues[PARAMETER_SENSI_PST]);
        const filteredNodes = filterSensiParameterRows(formValues[PARAMETER_SENSI_NODES]);

        const hasAnyEntries =
            filteredInjectionsSet.length > 0 ||
            filteredInjection.length > 0 ||
            filteredHvdc.length > 0 ||
            filteredPst.length > 0 ||
            filteredNodes.length > 0;

        if (!hasAnyEntries) {
            resetFactorsCount();
            // return a no-op cleanup function to ignore eslint consistent-return
            return () => {};
        }

        const filteredFormValues = {
            ...formValues,
            [PARAMETER_SENSI_INJECTIONS_SET]: filteredInjectionsSet,
            [PARAMETER_SENSI_INJECTION]: filteredInjection,
            [PARAMETER_SENSI_HVDC]: filteredHvdc,
            [PARAMETER_SENSI_PST]: filteredPst,
            [PARAMETER_SENSI_NODES]: filteredNodes,
        };
        const factorCountParams = formatNewParams(filteredFormValues);

        // timeout to avoid a 'flash' of the loading state when backend responds instantly
        let loadingTimeoutId: ReturnType<typeof setTimeout>;

        const controller = new AbortController();
        // build a signal which allows us to cancel the fetch by calling controller.abort() or the timeout fires
        const abortSignal = AbortSignal.any([controller.signal, AbortSignal.timeout(DEFAULT_TIMEOUT_MS)]);
        setIsLoading(true);

        getSensitivityAnalysisFactorsCount(
            studyUuid,
            currentNodeUuid,
            currentRootNetworkUuid,
            factorCountParams,
            abortSignal
        )
            .then((factorsCountResponse) => {
                if (active) {
                    setFactorsCount(factorsCountResponse);
                }
            })
            .catch((error) => {
                if (abortSignal.aborted && abortSignal.reason?.message === IGNORE_SIGNAL) {
                    return;
                }
                snackWithFallback(snackError, error, { headerId: 'getSensitivityAnalysisFactorsCountError' });
            })
            .finally(() => {
                if (active) {
                    // not too quick
                    loadingTimeoutId = setTimeout(() => setIsLoading(false), 500);
                }
            });

        return () => {
            active = false;
            controller?.abort(new Error(IGNORE_SIGNAL));
            clearTimeout(loadingTimeoutId);
            setIsLoading(false);
        };
        // globalBuildStatus is needed because when the node is build the factors must be recalculated
    }, [
        snackError,
        studyUuid,
        currentRootNetworkUuid,
        currentNodeUuid,
        factorCountRefreshTrigger,
        getValues,
        formatNewParams,
        resetFactorsCount,
        paramsFormInitialized,
        globalBuildStatus,
        isRootNode,
    ]);

    const onFormChanged = useCallback(() => {
        setFactorCountRefreshTrigger((prevState) => prevState + 1);
    }, []);

    const fromSensitivityAnalysisParamsDataToFormValues = useCallback(
        (parameters: SensitivityAnalysisParametersInfosEnriched): SensitivityAnalysisParametersFormSchema => {
            return {
                [PROVIDER]: parameters[PROVIDER],
                [FLOW_FLOW_SENSITIVITY_VALUE_THRESHOLD]: parameters.flowFlowSensitivityValueThreshold,
                [ANGLE_FLOW_SENSITIVITY_VALUE_THRESHOLD]: parameters.angleFlowSensitivityValueThreshold,
                [FLOW_VOLTAGE_SENSITIVITY_VALUE_THRESHOLD]: parameters.flowVoltageSensitivityValueThreshold,
                [PARAMETER_SENSI_INJECTIONS_SET]:
                    parameters.sensitivityInjectionsSet?.map((sensiInjectionsSet) => {
                        return {
                            [MONITORED_BRANCHES]:
                                sensiInjectionsSet[MONITORED_BRANCHES]?.map((sensiInjection) => {
                                    return {
                                        [FieldConstants.ID]: sensiInjection.id,
                                        [FieldConstants.NAME]: sensiInjection.name!, // schema name is required but dto fetched may not exist
                                    };
                                }) ?? [],
                            [INJECTIONS]:
                                sensiInjectionsSet[INJECTIONS]?.map((sensiInjection) => {
                                    return {
                                        [FieldConstants.ID]: sensiInjection.id,
                                        [FieldConstants.NAME]: sensiInjection.name!,
                                    };
                                }) ?? [],
                            [DISTRIBUTION_TYPE]: sensiInjectionsSet[DISTRIBUTION_TYPE],
                            [CONTINGENCIES]:
                                sensiInjectionsSet[CONTINGENCIES]?.map((sensiInjection) => {
                                    return {
                                        [FieldConstants.ID]: sensiInjection.id,
                                        [FieldConstants.NAME]: sensiInjection.name!,
                                    };
                                }) ?? [],
                            [ACTIVATED]: sensiInjectionsSet[ACTIVATED] ?? false,
                        };
                    }) ?? [],

                [PARAMETER_SENSI_INJECTION]:
                    parameters.sensitivityInjection?.map((sensiInjections) => {
                        return {
                            [MONITORED_BRANCHES]:
                                sensiInjections[MONITORED_BRANCHES]?.map((sensiInjection) => {
                                    return {
                                        [FieldConstants.ID]: sensiInjection.id,
                                        [FieldConstants.NAME]: sensiInjection.name!,
                                    };
                                }) ?? [],
                            [INJECTIONS]:
                                sensiInjections[INJECTIONS]?.map((sensiInjection) => {
                                    return {
                                        [FieldConstants.ID]: sensiInjection.id,
                                        [FieldConstants.NAME]: sensiInjection.name!,
                                    };
                                }) ?? [],
                            [CONTINGENCIES]:
                                sensiInjections[CONTINGENCIES]?.map((sensiInjection) => {
                                    return {
                                        [FieldConstants.ID]: sensiInjection.id,
                                        [FieldConstants.NAME]: sensiInjection.name!,
                                    };
                                }) ?? [],
                            [ACTIVATED]: sensiInjections[ACTIVATED] ?? false,
                        };
                    }) ?? [],
                [PARAMETER_SENSI_HVDC]:
                    parameters.sensitivityHVDC?.map((sensiInjectionsSet) => {
                        return {
                            [MONITORED_BRANCHES]:
                                sensiInjectionsSet[MONITORED_BRANCHES]?.map((sensiInjection) => {
                                    return {
                                        [FieldConstants.ID]: sensiInjection.id,
                                        [FieldConstants.NAME]: sensiInjection.name!,
                                    };
                                }) ?? [],
                            [HVDC_LINES]:
                                sensiInjectionsSet[HVDC_LINES]?.map((sensiInjection) => {
                                    return {
                                        [FieldConstants.ID]: sensiInjection.id,
                                        [FieldConstants.NAME]: sensiInjection.name!,
                                    };
                                }) ?? [],
                            [SENSITIVITY_TYPE]: sensiInjectionsSet[SENSITIVITY_TYPE],
                            [CONTINGENCIES]:
                                sensiInjectionsSet[CONTINGENCIES]?.map((sensiInjection) => {
                                    return {
                                        [FieldConstants.ID]: sensiInjection.id,
                                        [FieldConstants.NAME]: sensiInjection.name!,
                                    };
                                }) ?? [],
                            [ACTIVATED]: sensiInjectionsSet[ACTIVATED] ?? false,
                        };
                    }) ?? [],
                [PARAMETER_SENSI_PST]:
                    parameters.sensitivityPST?.map((sensiInjectionsSet) => {
                        return {
                            [MONITORED_BRANCHES]:
                                sensiInjectionsSet[MONITORED_BRANCHES]?.map((sensiInjection) => {
                                    return {
                                        [FieldConstants.ID]: sensiInjection.id,
                                        [FieldConstants.NAME]: sensiInjection.name!,
                                    };
                                }) ?? [],
                            [PSTS]:
                                sensiInjectionsSet[PSTS]?.map((sensiInjection) => {
                                    return {
                                        [FieldConstants.ID]: sensiInjection.id,
                                        [FieldConstants.NAME]: sensiInjection.name!,
                                    };
                                }) ?? [],
                            [SENSITIVITY_TYPE]: sensiInjectionsSet[SENSITIVITY_TYPE],
                            [CONTINGENCIES]:
                                sensiInjectionsSet[CONTINGENCIES]?.map((sensiInjection) => {
                                    return {
                                        [FieldConstants.ID]: sensiInjection.id,
                                        [FieldConstants.NAME]: sensiInjection.name!,
                                    };
                                }) ?? [],
                            [ACTIVATED]: sensiInjectionsSet[ACTIVATED] ?? false,
                        };
                    }) ?? [],
                [PARAMETER_SENSI_NODES]:
                    parameters.sensitivityNodes?.map((sensiInjectionsSet) => {
                        return {
                            [SUPERVISED_VOLTAGE_LEVELS]:
                                sensiInjectionsSet[SUPERVISED_VOLTAGE_LEVELS]?.map((sensiInjection) => {
                                    return {
                                        [FieldConstants.ID]: sensiInjection.id,
                                        [FieldConstants.NAME]: sensiInjection.name!,
                                    };
                                }) ?? [],
                            [EQUIPMENTS_IN_VOLTAGE_REGULATION]:
                                sensiInjectionsSet[EQUIPMENTS_IN_VOLTAGE_REGULATION]?.map((sensiInjection) => {
                                    return {
                                        [FieldConstants.ID]: sensiInjection.id,
                                        [FieldConstants.NAME]: sensiInjection.name!,
                                    };
                                }) ?? [],
                            [CONTINGENCIES]:
                                sensiInjectionsSet[CONTINGENCIES]?.map((sensiInjection) => {
                                    return {
                                        [FieldConstants.ID]: sensiInjection.id,
                                        [FieldConstants.NAME]: sensiInjection.name!,
                                    };
                                }) ?? [],
                            [ACTIVATED]: sensiInjectionsSet[ACTIVATED] ?? false,
                        };
                    }) ?? [],
            };
        },
        []
    );

    const onSaveInline = useCallback(
        (newParams: Record<string, any>) => {
            setSensitivityAnalysisParameters(studyUuid, formatNewParams(newParams))
                .then(() => {
                    const formattedParams = formatNewParams(newParams);
                    updateParameters(formattedParams);
                })
                .catch((error) => {
                    snackWithFallback(snackError, error, { headerId: 'updateSensitivityAnalysisParametersError' });
                });
        },
        [snackError, studyUuid, formatNewParams, updateParameters]
    );

    const onSaveDialog = useCallback(
        (formData: Record<string, any>) => {
            if (parametersUuid) {
                updateParametersElement(
                    formMethods,
                    parametersUuid,
                    () => mapSensitivityAnalysisParameters(formatNewParams(formData)),
                    formData[FieldConstants.NAME],
                    ElementType.SENSITIVITY_PARAMETERS,
                    formData[FieldConstants.DESCRIPTION] ?? ''
                ).catch((error) => {
                    snackWithFallback(snackError, error, { headerId: 'updateSensitivityAnalysisParametersError' });
                });
            }
        },
        [formMethods, parametersUuid, formatNewParams, snackError]
    );

    useEffect(() => {
        if (params) {
            reset({
                ...getNameElementEditorEmptyFormData(name, description),
                ...fromSensitivityAnalysisParamsDataToFormValues(params),
            });
            setParamsFormInitialized(true);
        }
    }, [description, name, params, reset, fromSensitivityAnalysisParamsDataToFormValues]);

    const isMaxResultsReached = useMemo(
        () => factorsCount.resultCount !== null && factorsCount.resultCount > MAX_RESULTS_COUNT,
        [factorsCount]
    );

    const isMaxVariablesReached = useMemo(
        () => factorsCount.variableCount !== null && factorsCount.variableCount > MAX_VARIABLES_COUNT,
        [factorsCount]
    );

    return {
        formMethods,
        formSchema,
        formattedProviders,
        fromSensitivityAnalysisParamsDataToFormValues,
        formatNewParams,
        params,
        paramsFormInitialized,
        isStudyLinked,
        onSaveInline,
        onSaveDialog,
        isMaxResultsReached,
        isMaxVariablesReached,
        isLoading,
        onFormChanged,
        emptyFormData,
        factorsCount,
        resetFactorsCount,
        onValidationError: onError,
        useSensiTabsReturn,
    };
};
