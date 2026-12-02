/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { SvgIcon, type SvgIconProps } from '@mui/material';
import LineSvg from '../../../images/equipments/line.svg?react';
import VoltageLevelSvg from '../../../images/equipments/voltageLevel.svg?react';
import SubstationSvg from '../../../images/equipments/substation.svg?react';
import BoundaryLineSvg from '../../../images/equipments/boundryLine.svg?react';
import TieLineSvg from '../../../images/equipments/tieLine.svg?react';
import BatterySvg from '../../../images/equipments/battery.svg?react';
import BusBarSectionSvg from '../../../images/equipments/busBarSection.svg?react';
import GeneratorSvg from '../../../images/equipments/generator.svg?react';
import HvdcSvg from '../../../images/equipments/hvdc.svg?react';
import ThreeWindingsTransformerSvg from '../../../images/equipments/threeWindingsTransformer.svg?react';
import ShuntCompensatorSvg from '../../../images/equipments/shuntCompensator.svg?react';
import LoadSvg from '../../../images/equipments/load.svg?react';
import StaticVarCompensatorSvg from '../../../images/equipments/StaticVarCompensator.svg?react';
import SwitchSvg from '../../../images/equipments/switch.svg?react';
import TwoWindingsTransformerSvg from '../../../images/equipments/twoWindingsTransformer.svg?react';

export function BatteryIcon(props: SvgIconProps) {
    return <SvgIcon component={BatterySvg} inheritViewBox {...props} />;
}

export function BoundaryLineIcon(props: SvgIconProps) {
    return <SvgIcon component={BoundaryLineSvg} inheritViewBox {...props} />;
}

export function BusBarSectionIcon(props: SvgIconProps) {
    return <SvgIcon component={BusBarSectionSvg} inheritViewBox {...props} />;
}

export function LineIcon(props: SvgIconProps) {
    return <SvgIcon component={LineSvg} inheritViewBox {...props} />;
}

export function VoltageLevelIcon(props: SvgIconProps) {
    return <SvgIcon component={VoltageLevelSvg} inheritViewBox {...props} />;
}

export function SubstationIcon(props: SvgIconProps) {
    return <SvgIcon component={SubstationSvg} inheritViewBox {...props} />;
}

export function TieLineIcon(props: SvgIconProps) {
    return <SvgIcon component={TieLineSvg} inheritViewBox {...props} />;
}

export function GeneratorIcon(props: SvgIconProps) {
    return <SvgIcon component={GeneratorSvg} inheritViewBox {...props} />;
}

export function HvdcIcon(props: SvgIconProps) {
    return <SvgIcon component={HvdcSvg} inheritViewBox {...props} />;
}

export function ThreeWindingsTransformerIcon(props: SvgIconProps) {
    return <SvgIcon component={ThreeWindingsTransformerSvg} inheritViewBox {...props} />;
}

export function ShuntCompensatorIcon(props: SvgIconProps) {
    return <SvgIcon component={ShuntCompensatorSvg} inheritViewBox {...props} />;
}

export function StaticVarCompensatorIcon(props: SvgIconProps) {
    return <SvgIcon component={StaticVarCompensatorSvg} inheritViewBox {...props} />;
}

export function SwitchIcon(props: SvgIconProps) {
    return <SvgIcon component={SwitchSvg} inheritViewBox {...props} />;
}

export function TwoWindingsTransformerIcon(props: SvgIconProps) {
    return <SvgIcon component={TwoWindingsTransformerSvg} inheritViewBox {...props} />;
}

export function LoadIcon(props: SvgIconProps) {
    return <SvgIcon component={LoadSvg} inheritViewBox {...props} />;
}
