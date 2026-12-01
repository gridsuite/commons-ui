/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { ReactNode } from 'react';
import { Box } from '@mui/material';
import { CustomTooltipInfo } from '../../ui';

interface OnlyCouplingSwitchValueEditorProps {
    children: ReactNode;
    tooltipTitle: string;
}

export function OnlyCouplingSwitchValueEditor(props: OnlyCouplingSwitchValueEditorProps) {
    const { children, tooltipTitle } = props;

    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ flex: 1, minWidth: 0 }}>{children}</Box>
            <CustomTooltipInfo tooltipProps={{ title: tooltipTitle }} />
        </Box>
    );
}
