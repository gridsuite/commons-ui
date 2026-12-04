/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { SvgIconProps } from '@mui/material';
import { ComponentType } from 'react';
import { EquipmentType } from '../../../utils/types/equipmentType';
import {
    BatteryIcon,
    BoundaryLineIcon,
    BusBarSectionIcon,
    GeneratorIcon,
    HvdcIcon,
    LineIcon,
    LoadIcon,
    ShuntCompensatorIcon,
    StaticVarCompensatorIcon,
    SubstationIcon,
    SwitchIcon,
    ThreeWindingsTransformerIcon,
    TieLineIcon,
    TwoWindingsTransformerIcon,
    VoltageLevelIcon,
} from './EquipmentIcons';

export const EQUIPMENT_TYPE_ICONS: Partial<Record<EquipmentType, ComponentType<SvgIconProps>>> = {
    [EquipmentType.BATTERY]: BatteryIcon,
    [EquipmentType.BOUNDARY_LINE]: BoundaryLineIcon,
    [EquipmentType.BUSBAR_SECTION]: BusBarSectionIcon,
    [EquipmentType.GENERATOR]: GeneratorIcon,
    [EquipmentType.HVDC_LINE]: HvdcIcon,
    [EquipmentType.HVDC_CONVERTER_STATION]: HvdcIcon,
    [EquipmentType.LCC_CONVERTER_STATION]: HvdcIcon,
    [EquipmentType.LINE]: LineIcon,
    [EquipmentType.LOAD]: LoadIcon,
    [EquipmentType.SHUNT_COMPENSATOR]: ShuntCompensatorIcon,
    [EquipmentType.STATIC_VAR_COMPENSATOR]: StaticVarCompensatorIcon,
    [EquipmentType.SUBSTATION]: SubstationIcon,
    [EquipmentType.SWITCH]: SwitchIcon,
    [EquipmentType.THREE_WINDINGS_TRANSFORMER]: ThreeWindingsTransformerIcon,
    [EquipmentType.TIE_LINE]: TieLineIcon,
    [EquipmentType.TWO_WINDINGS_TRANSFORMER]: TwoWindingsTransformerIcon,
    [EquipmentType.VOLTAGE_LEVEL]: VoltageLevelIcon,
};
