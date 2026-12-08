/**
 * Copyright (c) 2025, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import Archive from '@material-symbols/svg-400/outlined/archive.svg?react';
import { SvgIcon, type SvgIconProps } from '@mui/material';

export function ArchiveIcon(props: SvgIconProps) {
    return <SvgIcon component={Archive} inheritViewBox {...props} />;
}
