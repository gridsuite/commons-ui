/**
 * Copyright (c) 2023, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Box, Grid, Stack } from '@mui/material';
import { useWatch } from 'react-hook-form';
import { GeneratorDialogTab } from './generatorTabs.utils';
import { GeneratorDialogHeader, GeneratorDialogHeaderProps } from './GeneratorDialogHeader';
import { GeneratorDialogTabs } from './GeneratorDialogTabs';
import { GeneratorDialogTabsContent, GeneratorDialogTabsContentProps } from './GeneratorDialogTabsContent';
import { EquipmentType, FieldConstants, Identifiable } from '../../../../utils';
import { UseTabsReturn } from '../../../../hooks';
import { tabbedFormStyles } from '../../common';

interface GeneratorModificationFormProps
    extends GeneratorDialogHeaderProps, Omit<GeneratorDialogTabsContentProps, 'tabIndex'> {
    fetchVoltageLevelEquipments: (voltageLevelId: string) => Promise<(Identifiable & { type: EquipmentType })[]>;
    useTabsReturn: UseTabsReturn<GeneratorDialogTab>;
    equipmentIdPrefilled?: boolean;
}

export function GeneratorModificationForm({
    generatorToModify,
    updatePreviousReactiveCapabilityCurveTable,
    voltageLevelOptions,
    fetchBusesOrBusbarSections,
    PositionDiagramPane,
    fetchVoltageLevelEquipments,
    useTabsReturn,
    equipmentIdPrefilled = true,
}: Readonly<GeneratorModificationFormProps>) {
    const { selectedTab: tabIndex, tabsWithError: tabIndexesWithError, onTabChange } = useTabsReturn;

    const equipmentId = useWatch({ name: FieldConstants.EQUIPMENT_ID });

    return (
        <Stack spacing={2} sx={tabbedFormStyles.container}>
            <Grid>
                <GeneratorDialogHeader
                    generatorToModify={generatorToModify}
                    equipmentId={equipmentId}
                    equipmentIdPrefilled={equipmentIdPrefilled}
                />
            </Grid>
            <Grid>
                <GeneratorDialogTabs
                    tabIndex={tabIndex}
                    tabIndexesWithError={tabIndexesWithError}
                    onTabChange={onTabChange}
                />
            </Grid>
            <Box sx={tabbedFormStyles.scrollableContent}>
                <GeneratorDialogTabsContent
                    tabIndex={tabIndex}
                    generatorToModify={generatorToModify}
                    voltageLevelOptions={voltageLevelOptions}
                    fetchBusesOrBusbarSections={fetchBusesOrBusbarSections}
                    PositionDiagramPane={PositionDiagramPane}
                    updatePreviousReactiveCapabilityCurveTable={updatePreviousReactiveCapabilityCurveTable}
                    fetchVoltageLevelEquipments={fetchVoltageLevelEquipments}
                />
            </Box>
        </Stack>
    );
}
