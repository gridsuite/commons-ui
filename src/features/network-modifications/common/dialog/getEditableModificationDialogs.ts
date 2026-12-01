/*
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * SPDX-License-Identifier: MPL-2.0
 */

import { createElement } from 'react';
import { IntlShape } from 'react-intl';
import { ModificationType } from '../../../../utils/types/modificationType';
import { ModificationDialogProps } from './ModificationDialog';
import { FreeEntryLineCreationPane } from './FreeEntryLineCreationPane';
import { AttachmentPointCreationPane, NewVoltageLevelCreationPane } from './FreeEntryVoltageLevelCreationPane';
import {
    DeleteVoltageLevelOnLineForm,
    DeleteVoltageLevelOnLineIllustration,
    deleteVoltageLevelOnLineFormSchema,
    deleteVoltageLevelOnLineFormToDto,
    deleteVoltageLevelOnLineDtoToForm,
} from '../../deleteVoltageLevelOnLine';
import {
    equipmentDeletionFormSchema,
    equipmentDeletionFormToDto,
    equipmentDeletionDtoToForm,
    EquipmentDeletionForm,
} from '../../equipmentDeletion';
import {
    SubstationCreationForm,
    substationCreationFormToDto,
    substationCreationDtoToForm,
    substationCreationFormSchema,
    SubstationModificationForm,
    substationModificationFormSchema,
    substationModificationFormToDto,
    substationModificationDtoToForm,
} from '../../substation';
import {
    CouplingDeviceCreationForm,
    couplingDeviceCreationFormSchema,
    couplingDeviceCreationDtoToForm,
    couplingDeviceCreationFormToDto,
    VOLTAGE_LEVEL_TAB_FIELDS,
    VoltageLevelTab,
    VoltageLevelCreationForm,
    voltageLevelCreationEmptyFormData,
    voltageLevelCreationFormSchema,
    voltageLevelCreationFormToDto,
    voltageLevelCreationDtoToForm,
    VoltageLevelModificationForm,
    voltageLevelModificationWithMeasurementsFormSchema,
    voltageLevelModificationWithMeasurementsDtoToForm,
    voltageLevelModificationWithMeasurementsFormToDto,
    CreateVoltageLevelTopologyDto,
    createVoltageLevelTopologyFormSchema,
    createVoltageLevelTopologyDtoToForm,
    createVoltageLevelTopologyFormToDto,
    CreateVoltageLevelTopologyForm,
    voltageLevelTopologyModificationFormSchema,
    voltageLevelTopologyModificationFormToDto,
    voltageLevelTopologyModificationDtoToForm,
    VoltageLevelTopologyModificationForm,
    TopologyVoltageLevelModificationDto,
    VoltageLevelSectionCreationForm,
    voltageLevelSectionCreationFormSchema,
    voltageLevelSectionCreationDtoToForm,
    voltageLevelSectionCreationFormToDto,
    moveVoltageLevelFeederBaysFormSchema,
    moveVoltageLevelFeederBaysDtoToForm,
    moveVoltageLevelFeederBaysFormToDto,
    MoveVoltageLevelFeederBaysForm,
} from '../../voltageLevel';
import {
    LoadDialogTab,
    LOAD_TAB_FIELDS,
    LoadForm,
    loadCreationFormSchema,
    loadCreationDtoToForm,
    loadCreationFormToDto,
    loadModificationFormSchema,
    loadModificationDtoToForm,
    loadModificationFormToDto,
} from '../../load';
import {
    ByFilterDeletionForm,
    byFilterDeletionFormSchema,
    byFilterDeletionDtoToForm,
    byFilterDeletionFormToDto,
    ModificationByAssignmentForm,
    modificationByAssignmentFormSchema,
    modificationByAssignmentDtoToForm,
    modificationByAssignmentFormToDto,
    ModificationByFormulaForm,
    modificationByFormulaFormSchema,
    modificationByFormulaDtoToForm,
    modificationByFormulaFormToDto,
} from '../../by-filter';
import {
    generatorCreationFormSchema,
    generatorCreationDtoToForm,
    generatorCreationFormToDto,
    GeneratorCreationForm,
    generatorModificationFormSchema,
    generatorModificationDtoToForm,
    generatorModificationFormToDto,
    GeneratorDialogTab,
    GENERATOR_TAB_FIELDS,
    GeneratorModificationForm,
} from '../../generator';
import {
    batteryCreationFormSchema,
    batteryCreationDtoToForm,
    batteryCreationFormToDto,
    BatteryCreationForm,
    batteryModificationFormSchema,
    batteryModificationDtoToForm,
    batteryModificationFormToDto,
    BatteryDialogTab,
    BATTERY_TAB_FIELDS,
    BatteryModificationForm,
} from '../../battery';
import {
    ShuntCompensatorCreationForm,
    shuntCompensatorCreationFormSchema,
    shuntCompensatorCreationDtoToForm,
    shuntCompensatorCreationFormToDto,
    ShuntCompensatorModificationForm,
    shuntCompensatorModificationFormSchema,
    shuntCompensatorModificationDtoToForm,
    shuntCompensatorModificationFormToDto,
} from '../../shunt-compensator';
import {
    LccHvdcLineForm,
    LccHvdcLineDialogTab,
    HVDC_LCC_LINE_TAB_FIELDS,
    lccHvdcLineCreationFormSchema,
    lccHvdcLineCreationDtoToForm,
    lccHvdcLineCreationFormToDto,
    lccHvdcLineModificationFormSchema,
    lccHvdcLineModificationDtoToForm,
    lccHvdcLineModificationFormToDto,
    VscHvdcLineDialogTab,
    HVDC_LINE_TAB_FIELDS,
    VscHvdcLineForm,
    vscHvdcLineCreationFormSchema,
    vscHvdcLineCreationDtoToForm,
    vscHvdcLineCreationFormToDto,
    vscHvdcLineModificationFormSchema,
    vscHvdcLineModificationDtoToForm,
    vscHvdcLineModificationFormToDto,
} from '../../hvdcLine';
import {
    LineDialogTab,
    LINE_TAB_FIELDS,
    LineForm,
    lineCreationFormSchema,
    lineCreationDtoToForm,
    lineCreationFormToDto,
    lineModificationFormSchema,
    lineModificationDtoToForm,
    lineModificationFormToDto,
} from '../../line';
import {
    linesAttachToSplittingLinesFormSchema,
    linesAttachToSplittingLinesDtoToForm,
    linesAttachToSplittingLinesFormToDto,
    LinesAttachToSplittingLinesForm,
    LineAttachToSplitLinesIllustration,
} from '../../linesAttachToSplittingLines';
import {
    LineAttachToVoltageLevelCreationForm,
    LineAttachToVoltageLevelIllustration,
    lineAttachToVoltageLevelCreationFormSchema,
    lineAttachToVoltageLevelCreationDtoToForm,
    lineAttachToVoltageLevelCreationFormToDto,
    DeleteAttachingLineForm,
    DeleteAttachingLineIllustration,
    deleteAttachingLineFormSchema,
    deleteAttachingLineDtoToForm,
    deleteAttachingLineFormToDto,
} from '../../lineAttachToVoltageLevel';
import {
    LineSplitWithVoltageLevelCreationForm,
    LineSplitWithVoltageLevelIllustration,
    lineSplitWithVoltageLevelCreationFormSchema,
    lineSplitWithVoltageLevelCreationDtoToForm,
    lineSplitWithVoltageLevelCreationFormToDto,
} from '../../lineSplitWithVoltageLevel';
import {
    TwoWindingsTransformerDialogTab,
    TWT_TAB_FIELDS,
    TwoWindingsTransformerForm,
    twoWindingsTransformerCreationFormSchema,
    twoWindingsTransformerCreationDtoToForm,
    twoWindingsTransformerCreationFormToDto,
    twoWindingsTransformerModificationFormSchema,
    twoWindingsTransformerModificationDtoToForm,
    twoWindingsTransformerModificationFormToDto,
} from '../../twoWindingsTransformer';
import {
    StaticVarCompensatorForm,
    StaticVarCompensatorDialogTab,
    STATIC_VAR_COMPENSATOR_TAB_FIELDS,
    staticVarCompensatorCreationFormSchema,
    staticVarCompensatorDtoToForm,
    staticVarCompensatorCreationFormToDto,
} from '../../static-var-compensator';
import {
    TabularModificationType,
    tabularFormSchema,
    tabularCreationDtoToForm,
    tabularCreationFormToDto,
    tabularModificationDtoToForm,
    tabularModificationFormToDto,
    TabularForm,
} from '../../tabular';
import {
    generationDispatchFormSchema,
    generationDispatchDtoToForm,
    generationDispatchFormToDto,
    GenerationDispatchForm,
} from '../../generationDispatch';
import {
    limitSetsTabularModificationFormSchema,
    limitSetsTabularModificationDtoToForm,
    limitSetsTabularModificationFormToDto,
    LimitSetsTabularModificationForm,
} from '../../limit-sets';
import {
    generatorScalingFormToDto,
    generatorScalingDtoToForm,
    generatorScalingFormSchema,
    GeneratorScalingForm,
    loadScalingFormToDto,
    loadScalingDtoToForm,
    loadScalingFormSchema,
    LoadScalingForm,
} from '../../scaling';
import {
    BalancesAdjustmentTab,
    BALANCES_ADJUSTMENT_TAB_FIELDS,
    balancesAdjustmentFormSchema,
    balancesAdjustmentDtoToForm,
    balancesAdjustmentFormToDto,
    BalancesAdjustmentForm,
} from '../../balancesAdjustment';
import {
    networkReductionFormSchema,
    networkReductionDtoToForm,
    networkReductionFormToDto,
    NetworkReductionForm,
} from '../../networkReduction';

export type SpecificModificationDialogProps = Pick<
    ModificationDialogProps<any, any>,
    | 'formSchema'
    | 'dtoToForm'
    | 'formToDto'
    | 'errorHeaderId'
    | 'titleId'
    | 'ModificationForm'
    | 'isModification'
    | 'removeOptional'
    | 'dialogWidth'
    | 'unscrollableFullHeight'
    | 'getExtraFormProps'
    | 'tabsProps'
    | 'subtitle'
    | 'emptyFormData'
>;

const getVoltageLevelTopologyExtraFormProps = (dto: CreateVoltageLevelTopologyDto) => ({
    voltageLevelId: dto.voltageLevelId,
});

const getVoltageLevelTopologyModificationExtraFormProps = (dto: TopologyVoltageLevelModificationDto) => ({
    voltageLevelToModify: dto,
});

function TabularCreationForm() {
    return createElement(TabularForm, { dialogMode: TabularModificationType.CREATION });
}

function TabularModificationForm() {
    return createElement(TabularForm, { dialogMode: TabularModificationType.MODIFICATION });
}

const getLineSplitWithVoltageLevelExtraFormProps = () => ({
    NewVoltageLevelPane: NewVoltageLevelCreationPane,
});

const getLineAttachToVoltageLevelExtraFormProps = () => ({
    NewVoltageLevelPane: NewVoltageLevelCreationPane,
    AttachmentPointPane: AttachmentPointCreationPane,
    AttachedLinePane: FreeEntryLineCreationPane,
});

/** Creates dialog configurations using the current locale. */
export const getEditableModificationDialogs = (
    intl: IntlShape
): Map<ModificationType, SpecificModificationDialogProps> => {
    return new Map<ModificationType, SpecificModificationDialogProps>([
        [
            ModificationType.GENERATION_DISPATCH,
            {
                formSchema: generationDispatchFormSchema,
                dtoToForm: generationDispatchDtoToForm,
                formToDto: generationDispatchFormToDto,
                errorHeaderId: 'GenerationDispatchError',
                titleId: 'GenerationDispatch',
                ModificationForm: GenerationDispatchForm,
                removeOptional: false,
                dialogWidth: 'md',
            },
        ],
        [
            ModificationType.EQUIPMENT_DELETION,
            {
                formSchema: equipmentDeletionFormSchema,
                dtoToForm: equipmentDeletionDtoToForm,
                formToDto: equipmentDeletionFormToDto,
                errorHeaderId: 'UnableToDeleteEquipment',
                titleId: 'DeleteEquipment',
                ModificationForm: EquipmentDeletionForm,
                removeOptional: false,
                dialogWidth: 'md',
            },
        ],
        [
            ModificationType.SUBSTATION_CREATION,
            {
                formSchema: substationCreationFormSchema,
                dtoToForm: substationCreationDtoToForm,
                formToDto: substationCreationFormToDto,
                errorHeaderId: 'SubstationCreationError',
                titleId: 'CreateSubstation',
                ModificationForm: SubstationCreationForm,
                removeOptional: false,
                dialogWidth: 'md',
            },
        ],
        [
            ModificationType.SUBSTATION_MODIFICATION,
            {
                formSchema: substationModificationFormSchema,
                dtoToForm: (substationDto) => substationModificationDtoToForm(substationDto, false),
                formToDto: substationModificationFormToDto,
                errorHeaderId: 'SubstationModificationError',
                titleId: 'ModifySubstation',
                ModificationForm: SubstationModificationForm,
                removeOptional: true,
            },
        ],
        [
            ModificationType.VSC_CREATION,
            {
                formSchema: vscHvdcLineCreationFormSchema,
                dtoToForm: vscHvdcLineCreationDtoToForm,
                formToDto: vscHvdcLineCreationFormToDto,
                errorHeaderId: 'HvdcCreationError',
                titleId: 'CreateVsc',
                ModificationForm: VscHvdcLineForm,
                dialogWidth: 'md',
                unscrollableFullHeight: true,
                isModification: false,
                removeOptional: false,
                tabsProps: {
                    defaultTab: VscHvdcLineDialogTab.HVDC_LINE_TAB,
                    tabFields: HVDC_LINE_TAB_FIELDS,
                },
            },
        ],
        [
            ModificationType.VSC_MODIFICATION,
            {
                formSchema: vscHvdcLineModificationFormSchema,
                dtoToForm: (lineDto) => vscHvdcLineModificationDtoToForm(lineDto, false),
                formToDto: vscHvdcLineModificationFormToDto,
                errorHeaderId: 'HvdcModificationError',
                titleId: 'ModifyVsc',
                ModificationForm: VscHvdcLineForm,
                dialogWidth: 'md',
                unscrollableFullHeight: true,
                isModification: true,
                removeOptional: true,
                tabsProps: {
                    defaultTab: VscHvdcLineDialogTab.HVDC_LINE_TAB,
                    tabFields: HVDC_LINE_TAB_FIELDS,
                },
            },
        ],
        [
            ModificationType.LCC_CREATION,
            {
                formSchema: lccHvdcLineCreationFormSchema,
                dtoToForm: lccHvdcLineCreationDtoToForm,
                formToDto: lccHvdcLineCreationFormToDto,
                errorHeaderId: 'HvdcLccCreationError',
                titleId: 'CreateLcc',
                ModificationForm: LccHvdcLineForm,
                dialogWidth: 'md',
                unscrollableFullHeight: true,
                isModification: false,
                removeOptional: false,
                tabsProps: {
                    defaultTab: LccHvdcLineDialogTab.HVDC_LINE_TAB,
                    tabFields: HVDC_LCC_LINE_TAB_FIELDS,
                },
            },
        ],
        [
            ModificationType.LCC_MODIFICATION,
            {
                formSchema: lccHvdcLineModificationFormSchema,
                dtoToForm: (lineDto) => lccHvdcLineModificationDtoToForm(lineDto, false),
                formToDto: lccHvdcLineModificationFormToDto,
                errorHeaderId: 'HvdcLccModificationError',
                titleId: 'ModifyLcc',
                ModificationForm: LccHvdcLineForm,
                dialogWidth: 'md',
                unscrollableFullHeight: true,
                isModification: true,
                removeOptional: true,
                tabsProps: {
                    defaultTab: LccHvdcLineDialogTab.HVDC_LINE_TAB,
                    tabFields: HVDC_LCC_LINE_TAB_FIELDS,
                },
            },
        ],
        [
            ModificationType.TWO_WINDINGS_TRANSFORMER_CREATION,
            {
                formSchema: twoWindingsTransformerCreationFormSchema,
                dtoToForm: twoWindingsTransformerCreationDtoToForm,
                formToDto: twoWindingsTransformerCreationFormToDto,
                errorHeaderId: 'TwoWindingsTransformerCreationError',
                titleId: 'CreateTwoWindingsTransformer',
                ModificationForm: TwoWindingsTransformerForm,
                unscrollableFullHeight: true,
                isModification: false,
                removeOptional: false,
                dialogWidth: 'xl', // for steps table
                tabsProps: {
                    defaultTab: TwoWindingsTransformerDialogTab.CONNECTIVITY_TAB,
                    tabFields: TWT_TAB_FIELDS,
                },
            },
        ],
        [
            ModificationType.TWO_WINDINGS_TRANSFORMER_MODIFICATION,
            {
                formSchema: twoWindingsTransformerModificationFormSchema,
                dtoToForm: (twtDto) => twoWindingsTransformerModificationDtoToForm(twtDto, false),
                formToDto: (twtForm, editData) =>
                    twoWindingsTransformerModificationFormToDto(twtForm, editData, intl, null),
                errorHeaderId: 'TwoWindingsTransformerModificationError',
                titleId: 'ModifyTwoWindingsTransformer',
                ModificationForm: TwoWindingsTransformerForm,
                unscrollableFullHeight: true,
                isModification: true,
                removeOptional: true,
                dialogWidth: 'xl',
                tabsProps: {
                    defaultTab: TwoWindingsTransformerDialogTab.CONNECTIVITY_TAB,
                    tabFields: TWT_TAB_FIELDS,
                },
            },
        ],
        [
            ModificationType.LINE_CREATION,
            {
                formSchema: lineCreationFormSchema(true),
                dtoToForm: lineCreationDtoToForm,
                formToDto: lineCreationFormToDto,
                errorHeaderId: 'LineCreationError',
                titleId: 'CreateLine',
                ModificationForm: LineForm,
                dialogWidth: 'xl',
                unscrollableFullHeight: true,
                isModification: false,
                removeOptional: false,
                tabsProps: { defaultTab: LineDialogTab.CONNECTIVITY_TAB, tabFields: LINE_TAB_FIELDS },
            },
        ],
        [
            ModificationType.LINE_MODIFICATION,
            {
                formSchema: lineModificationFormSchema,
                dtoToForm: (lineDto) => lineModificationDtoToForm(lineDto, false),
                formToDto: (lineForm) => lineModificationFormToDto(lineForm, intl),
                errorHeaderId: 'LineModificationError',
                titleId: 'ModifyLine',
                ModificationForm: LineForm,
                dialogWidth: 'xl',
                unscrollableFullHeight: true,
                isModification: true,
                removeOptional: true,
                tabsProps: { defaultTab: LineDialogTab.CONNECTIVITY_TAB, tabFields: LINE_TAB_FIELDS },
            },
        ],
        [
            ModificationType.BATTERY_CREATION,
            {
                formSchema: batteryCreationFormSchema,
                dtoToForm: batteryCreationDtoToForm,
                formToDto: batteryCreationFormToDto,
                errorHeaderId: 'BatteryCreationError',
                titleId: 'CreateBattery',
                ModificationForm: BatteryCreationForm,
                removeOptional: false,
                dialogWidth: 'md',
            },
        ],
        [
            ModificationType.BATTERY_MODIFICATION,
            {
                formSchema: batteryModificationFormSchema,
                dtoToForm: (batteryDto) => batteryModificationDtoToForm(batteryDto, false),
                formToDto: batteryModificationFormToDto,
                errorHeaderId: 'BatteryModificationError',
                titleId: 'ModifyBattery',
                ModificationForm: BatteryModificationForm,
                dialogWidth: 'md',
                unscrollableFullHeight: true,
                removeOptional: true,
                tabsProps: { defaultTab: BatteryDialogTab.CONNECTIVITY_TAB, tabFields: BATTERY_TAB_FIELDS },
            },
        ],
        [
            ModificationType.GENERATOR_CREATION,
            {
                formSchema: generatorCreationFormSchema,
                dtoToForm: generatorCreationDtoToForm,
                formToDto: generatorCreationFormToDto,
                errorHeaderId: 'GeneratorCreationError',
                titleId: 'CreateGenerator',
                ModificationForm: GeneratorCreationForm,
                removeOptional: false,
                dialogWidth: 'md',
            },
        ],
        [
            ModificationType.GENERATOR_MODIFICATION,
            {
                formSchema: generatorModificationFormSchema,
                dtoToForm: (generatorDto) => generatorModificationDtoToForm(generatorDto, false),
                formToDto: generatorModificationFormToDto,
                errorHeaderId: 'GeneratorModificationError',
                titleId: 'ModifyGenerator',
                ModificationForm: GeneratorModificationForm,
                dialogWidth: 'md',
                unscrollableFullHeight: true,
                removeOptional: true,
                tabsProps: { defaultTab: GeneratorDialogTab.CONNECTIVITY_TAB, tabFields: GENERATOR_TAB_FIELDS },
            },
        ],
        [
            ModificationType.LOAD_CREATION,
            {
                formSchema: loadCreationFormSchema,
                dtoToForm: loadCreationDtoToForm,
                formToDto: loadCreationFormToDto,
                errorHeaderId: 'LoadCreationError',
                titleId: 'CreateLoad',
                ModificationForm: LoadForm,
                dialogWidth: 'md',
                unscrollableFullHeight: true,
                isModification: false,
                removeOptional: false,
                tabsProps: { defaultTab: LoadDialogTab.CONNECTIVITY_TAB, tabFields: LOAD_TAB_FIELDS },
            },
        ],
        [
            ModificationType.LOAD_MODIFICATION,
            {
                formSchema: loadModificationFormSchema,
                dtoToForm: (loadDto) => loadModificationDtoToForm(loadDto, false),
                formToDto: loadModificationFormToDto,
                errorHeaderId: 'LoadModificationError',
                titleId: 'ModifyLoad',
                ModificationForm: LoadForm,
                dialogWidth: 'md',
                unscrollableFullHeight: true,
                isModification: true,
                removeOptional: true,
                tabsProps: { defaultTab: LoadDialogTab.CONNECTIVITY_TAB, tabFields: LOAD_TAB_FIELDS },
            },
        ],
        [
            ModificationType.VOLTAGE_LEVEL_CREATION,
            {
                formSchema: voltageLevelCreationFormSchema,
                dtoToForm: (dto) => voltageLevelCreationDtoToForm(dto, intl, false),
                formToDto: voltageLevelCreationFormToDto,
                errorHeaderId: 'VoltageLevelCreationError',
                titleId: 'CreateVoltageLevel',
                ModificationForm: VoltageLevelCreationForm,
                dialogWidth: 'md',
                unscrollableFullHeight: true,
                removeOptional: false,
                tabsProps: { defaultTab: VoltageLevelTab.SUBSTATION_TAB, tabFields: VOLTAGE_LEVEL_TAB_FIELDS },
                emptyFormData: voltageLevelCreationEmptyFormData,
            },
        ],
        [
            ModificationType.BALANCES_ADJUSTMENT,
            {
                formSchema: balancesAdjustmentFormSchema,
                dtoToForm: balancesAdjustmentDtoToForm,
                formToDto: (form, dto) => balancesAdjustmentFormToDto(form, dto?.loadFlowParametersId ?? null),
                errorHeaderId: 'BalancesAdjustmentError',
                titleId: 'BalancesAdjustment',
                ModificationForm: BalancesAdjustmentForm,
                removeOptional: true,
                dialogWidth: 'md',
                tabsProps: {
                    defaultTab: BalancesAdjustmentTab.AREAS_TAB,
                    tabFields: BALANCES_ADJUSTMENT_TAB_FIELDS,
                },
            },
        ],
        [
            ModificationType.VOLTAGE_LEVEL_MODIFICATION,
            {
                formSchema: voltageLevelModificationWithMeasurementsFormSchema,
                dtoToForm: (dto) => voltageLevelModificationWithMeasurementsDtoToForm(dto, false),
                formToDto: voltageLevelModificationWithMeasurementsFormToDto,
                errorHeaderId: 'VoltageLevelModificationError',
                titleId: 'ModifyVoltageLevel',
                ModificationForm: VoltageLevelModificationForm,
                dialogWidth: 'md',
                unscrollableFullHeight: true,
                removeOptional: true,
            },
        ],
        [
            ModificationType.VOLTAGE_LEVEL_TOPOLOGY_MODIFICATION,
            {
                formSchema: voltageLevelTopologyModificationFormSchema,
                dtoToForm: (dto) => voltageLevelTopologyModificationDtoToForm(dto, false),
                formToDto: voltageLevelTopologyModificationFormToDto,
                errorHeaderId: 'VoltageLevelTopologyModificationError',
                titleId: 'ModifyVoltageLevelTopology',
                ModificationForm: VoltageLevelTopologyModificationForm,
                removeOptional: true,
                isModification: true,
                getExtraFormProps: getVoltageLevelTopologyModificationExtraFormProps,
                unscrollableFullHeight: true,
                dialogWidth: 'md',
            },
        ],

        [
            ModificationType.CREATE_VOLTAGE_LEVEL_TOPOLOGY,
            {
                formSchema: createVoltageLevelTopologyFormSchema,
                dtoToForm: (dto) => createVoltageLevelTopologyDtoToForm(dto, intl),
                formToDto: (form, dto: CreateVoltageLevelTopologyDto) =>
                    createVoltageLevelTopologyFormToDto(form, dto.voltageLevelId),
                errorHeaderId: 'CreateVoltageLevelTopologyError',
                titleId: 'CreateVoltageLevelTopology',
                ModificationForm: CreateVoltageLevelTopologyForm,
                isModification: true,
                removeOptional: false,
                getExtraFormProps: getVoltageLevelTopologyExtraFormProps,
                dialogWidth: 'md',
            },
        ],
        [
            ModificationType.SHUNT_COMPENSATOR_CREATION,
            {
                formSchema: shuntCompensatorCreationFormSchema,
                dtoToForm: shuntCompensatorCreationDtoToForm,
                formToDto: shuntCompensatorCreationFormToDto,
                errorHeaderId: 'ShuntCompensatorCreationError',
                titleId: 'CreateShuntCompensator',
                ModificationForm: ShuntCompensatorCreationForm,
                removeOptional: false,
                dialogWidth: 'md',
            },
        ],
        [
            ModificationType.LINE_SPLIT_WITH_VOLTAGE_LEVEL,
            {
                formSchema: lineSplitWithVoltageLevelCreationFormSchema,
                dtoToForm: lineSplitWithVoltageLevelCreationDtoToForm,
                formToDto: lineSplitWithVoltageLevelCreationFormToDto,
                errorHeaderId: 'LineDivisionError',
                titleId: 'LineSplitWithVoltageLevel',
                ModificationForm: LineSplitWithVoltageLevelCreationForm,
                subtitle: createElement(LineSplitWithVoltageLevelIllustration),
                getExtraFormProps: getLineSplitWithVoltageLevelExtraFormProps,
                removeOptional: false,
                dialogWidth: 'md',
            },
        ],
        [
            ModificationType.LINE_ATTACH_TO_VOLTAGE_LEVEL,
            {
                formSchema: lineAttachToVoltageLevelCreationFormSchema,
                dtoToForm: lineAttachToVoltageLevelCreationDtoToForm,
                formToDto: lineAttachToVoltageLevelCreationFormToDto,
                errorHeaderId: 'LineAttachmentError',
                titleId: 'LineAttachToVoltageLevel',
                ModificationForm: LineAttachToVoltageLevelCreationForm,
                subtitle: createElement(LineAttachToVoltageLevelIllustration),
                getExtraFormProps: getLineAttachToVoltageLevelExtraFormProps,
                removeOptional: false,
                dialogWidth: 'md',
            },
        ],
        [
            ModificationType.DELETE_ATTACHING_LINE,
            {
                formSchema: deleteAttachingLineFormSchema,
                dtoToForm: deleteAttachingLineDtoToForm,
                formToDto: deleteAttachingLineFormToDto,
                errorHeaderId: 'DeleteAttachingLineError',
                titleId: 'DeleteAttachingLine',
                ModificationForm: DeleteAttachingLineForm,
                subtitle: createElement(DeleteAttachingLineIllustration),
                removeOptional: false,
                dialogWidth: 'md',
            },
        ],
        [
            ModificationType.SHUNT_COMPENSATOR_MODIFICATION,
            {
                formSchema: shuntCompensatorModificationFormSchema,
                dtoToForm: (shuntDto) => shuntCompensatorModificationDtoToForm(shuntDto, false),
                formToDto: shuntCompensatorModificationFormToDto,
                errorHeaderId: 'ShuntCompensatorModificationError',
                titleId: 'ModifyShuntCompensator',
                ModificationForm: ShuntCompensatorModificationForm,
                isModification: true,
                removeOptional: true,
                dialogWidth: 'md',
            },
        ],
        [
            ModificationType.STATIC_VAR_COMPENSATOR_CREATION,
            {
                formSchema: staticVarCompensatorCreationFormSchema,
                dtoToForm: staticVarCompensatorDtoToForm,
                formToDto: staticVarCompensatorCreationFormToDto,
                errorHeaderId: 'StaticVarCompensatorCreationError',
                titleId: 'CreateStaticVarCompensator',
                ModificationForm: StaticVarCompensatorForm,
                dialogWidth: 'md',
                unscrollableFullHeight: true,
                removeOptional: false,
                tabsProps: {
                    defaultTab: StaticVarCompensatorDialogTab.CONNECTIVITY_TAB,
                    tabFields: STATIC_VAR_COMPENSATOR_TAB_FIELDS,
                },
            },
        ],
        [
            ModificationType.CREATE_COUPLING_DEVICE,
            {
                formSchema: couplingDeviceCreationFormSchema,
                dtoToForm: couplingDeviceCreationDtoToForm,
                formToDto: couplingDeviceCreationFormToDto,
                errorHeaderId: 'CreateCouplingDeviceError',
                titleId: 'CreateCouplingDevice',
                ModificationForm: CouplingDeviceCreationForm,
                removeOptional: false,
                dialogWidth: 'md',
            },
        ],
        [
            ModificationType.MOVE_VOLTAGE_LEVEL_FEEDER_BAYS,
            {
                formSchema: moveVoltageLevelFeederBaysFormSchema,
                dtoToForm: moveVoltageLevelFeederBaysDtoToForm,
                formToDto: moveVoltageLevelFeederBaysFormToDto,
                errorHeaderId: 'MoveVoltageLevelFeederBaysError',
                titleId: 'MoveVoltageLevelFeederBays',
                ModificationForm: MoveVoltageLevelFeederBaysForm,
                removeOptional: false,
                unscrollableFullHeight: true,
                dialogWidth: 'lg',
            },
        ],
        [
            ModificationType.MODIFICATION_BY_ASSIGNMENT,
            {
                formSchema: modificationByAssignmentFormSchema,
                dtoToForm: modificationByAssignmentDtoToForm,
                formToDto: modificationByAssignmentFormToDto,
                errorHeaderId: 'ModifyByAssignment',
                titleId: 'ModifyByAssignment',
                ModificationForm: ModificationByAssignmentForm,
                removeOptional: false,
            },
        ],
        [
            ModificationType.BY_FORMULA_MODIFICATION,
            {
                formSchema: modificationByFormulaFormSchema,
                dtoToForm: modificationByFormulaDtoToForm,
                formToDto: modificationByFormulaFormToDto,
                errorHeaderId: 'ModifyByFormula',
                titleId: 'ModifyByFormula',
                ModificationForm: ModificationByFormulaForm,
                removeOptional: false,
                unscrollableFullHeight: true,
                dialogWidth: 'xl',
            },
        ],
        [
            ModificationType.BY_FILTER_DELETION,
            {
                formSchema: byFilterDeletionFormSchema,
                dtoToForm: byFilterDeletionDtoToForm,
                formToDto: byFilterDeletionFormToDto,
                errorHeaderId: 'UnableToDeleteEquipment',
                titleId: 'DeleteEquipmentByFilter',
                ModificationForm: ByFilterDeletionForm,
                removeOptional: false,
                dialogWidth: 'md',
            },
        ],
        [
            ModificationType.TABULAR_CREATION,
            {
                formSchema: tabularFormSchema,
                dtoToForm: tabularCreationDtoToForm,
                formToDto: tabularCreationFormToDto,
                errorHeaderId: 'TabularCreationError',
                titleId: 'TabularCreation',
                ModificationForm: TabularCreationForm,
                removeOptional: false,
                unscrollableFullHeight: true,
                dialogWidth: 'lg',
            },
        ],
        [
            ModificationType.TABULAR_MODIFICATION,
            {
                formSchema: tabularFormSchema,
                dtoToForm: tabularModificationDtoToForm,
                formToDto: tabularModificationFormToDto,
                errorHeaderId: 'TabularModificationError',
                titleId: 'TabularModification',
                ModificationForm: TabularModificationForm,
                removeOptional: false,
                unscrollableFullHeight: true,
                dialogWidth: 'lg',
            },
        ],
        [
            ModificationType.LIMIT_SETS_TABULAR_MODIFICATION,
            {
                formSchema: limitSetsTabularModificationFormSchema,
                dtoToForm: limitSetsTabularModificationDtoToForm,
                formToDto: limitSetsTabularModificationFormToDto,
                errorHeaderId: 'TabularModificationError',
                titleId: 'LimitSetsTabularModification',
                ModificationForm: LimitSetsTabularModificationForm,
                removeOptional: false,
                unscrollableFullHeight: true,
            },
        ],
        [
            ModificationType.CREATE_VOLTAGE_LEVEL_SECTION,
            {
                formSchema: voltageLevelSectionCreationFormSchema,
                dtoToForm: voltageLevelSectionCreationDtoToForm,
                formToDto: (form) => voltageLevelSectionCreationFormToDto(form),
                errorHeaderId: 'VoltageLevelSectionCreationError',
                titleId: 'CreateVoltageLevelSection',
                ModificationForm: VoltageLevelSectionCreationForm,
                removeOptional: false,
                dialogWidth: 'md',
            },
        ],
        [
            ModificationType.DELETE_VOLTAGE_LEVEL_ON_LINE,
            {
                formSchema: deleteVoltageLevelOnLineFormSchema,
                dtoToForm: deleteVoltageLevelOnLineDtoToForm,
                formToDto: deleteVoltageLevelOnLineFormToDto,
                errorHeaderId: 'DeleteVoltageLevelOnLineError',
                titleId: 'DeleteVoltageLevelOnLine',
                subtitle: createElement(DeleteVoltageLevelOnLineIllustration),
                ModificationForm: DeleteVoltageLevelOnLineForm,
                removeOptional: false,
                dialogWidth: 'md',
            },
        ],
        [
            ModificationType.GENERATOR_SCALING,
            {
                formSchema: generatorScalingFormSchema,
                dtoToForm: generatorScalingDtoToForm,
                formToDto: generatorScalingFormToDto,
                errorHeaderId: 'GeneratorScalingError',
                titleId: 'GeneratorScaling',
                ModificationForm: GeneratorScalingForm,
                removeOptional: false,
                dialogWidth: 'md',
            },
        ],
        [
            ModificationType.LOAD_SCALING,
            {
                formSchema: loadScalingFormSchema,
                dtoToForm: loadScalingDtoToForm,
                formToDto: loadScalingFormToDto,
                errorHeaderId: 'LoadScalingError',
                titleId: 'LoadScaling',
                ModificationForm: LoadScalingForm,
                removeOptional: false,
                dialogWidth: 'md',
            },
        ],
        [
            ModificationType.LINES_ATTACH_TO_SPLIT_LINES,
            {
                formSchema: linesAttachToSplittingLinesFormSchema,
                dtoToForm: linesAttachToSplittingLinesDtoToForm,
                formToDto: linesAttachToSplittingLinesFormToDto,
                errorHeaderId: 'LinesAttachToSplitLinesError',
                titleId: 'LinesAttachToSplitLines',
                subtitle: createElement(LineAttachToSplitLinesIllustration),
                ModificationForm: LinesAttachToSplittingLinesForm,
                removeOptional: false,
                dialogWidth: 'md',
            },
        ],
        [
            ModificationType.NETWORK_REDUCTION,
            {
                formSchema: networkReductionFormSchema,
                dtoToForm: networkReductionDtoToForm,
                formToDto: networkReductionFormToDto,
                errorHeaderId: 'NetworkReductionError',
                titleId: 'NetworkReduction',
                ModificationForm: NetworkReductionForm,
                removeOptional: true,
                dialogWidth: 'md',
            },
        ],
    ]);
};
