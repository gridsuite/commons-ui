/**
 * Copyright (c) 2025, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { useCallback, useState } from 'react';
import { IconButton, Tooltip } from '@mui/material';
import { FormattedMessage } from 'react-intl';
import { Row } from '@tanstack/react-table';
import { DescriptionModificationDialog } from '../../../components/ui/dialogs';
import { EditNoteIcon } from '../../../components/ui/icons';
import { updateElement } from '../../../services';
import { ComposedModificationMetadata, ElementType } from '../../../utils';
import { createEditDescriptionStyle } from '../network-modification-table-styles';
import { isReferenceModification } from '../utils';
import type { UpdateModificationMetadataFn } from '../network-modifications-table.type';

export interface DescriptionCellProps {
    row: Row<ComposedModificationMetadata>;
    isDisabled?: boolean;
    // the dialog stays reachable to read an existing description, only its validation is denied
    isSaveDisabled?: boolean;
    onUpdateModificationNameAndDescription?: UpdateModificationMetadataFn;
}

export function DescriptionCell(props: Readonly<DescriptionCellProps>) {
    const { row, isDisabled = false, isSaveDisabled = false, onUpdateModificationNameAndDescription } = props;
    const [isLoading, setIsLoading] = useState(false);
    const [openDescModificationDialog, setOpenDescModificationDialog] = useState(false);

    const data = row.original;
    const modificationUuid = data.uuid;
    const { description } = data;
    const empty = !description;

    const canUpdateDescription =
        isReferenceModification(data) || !!data.parentSharedUuid || !!onUpdateModificationNameAndDescription;

    const updateModification = useCallback(
        async (descriptionRecord: Record<string, string>) => {
            if (!canUpdateDescription) {
                return;
            }
            setIsLoading(true);
            try {
                if (isReferenceModification(data)) {
                    await updateElement(
                        data.referencedId,
                        {
                            elementUuid: data.referencedId,
                            description: descriptionRecord.description,
                        },
                        ElementType.MODIFICATION
                    );
                } else if (data.parentSharedUuid) {
                    await updateElement(
                        data.parentSharedUuid,
                        {
                            elementUuid: data.uuid,
                            description: descriptionRecord.description,
                        },
                        ElementType.MODIFICATION
                    );
                } else {
                    await onUpdateModificationNameAndDescription?.(modificationUuid, {
                        description: descriptionRecord.description,
                        type: data.type,
                    });
                }
            } finally {
                setIsLoading(false);
            }
        },
        [modificationUuid, data, onUpdateModificationNameAndDescription, canUpdateDescription]
    );

    const handleDescDialogClose = useCallback(() => {
        setOpenDescModificationDialog(false);
    }, []);

    const handleModifyDescription = useCallback(() => {
        setOpenDescModificationDialog(true);
    }, []);

    // As the description is empty and we can't update it, we don't want to render the cell and its button
    if (empty && isSaveDisabled) {
        return null;
    }

    return (
        <>
            {openDescModificationDialog && modificationUuid && (
                <DescriptionModificationDialog
                    open
                    description={description ?? ''}
                    onClose={handleDescDialogClose}
                    updateElement={updateModification}
                    disabledSave={isSaveDisabled || !canUpdateDescription}
                />
            )}
            <Tooltip title={description ?? <FormattedMessage id="addDescription" />} arrow enterDelay={250}>
                <span>
                    <IconButton
                        onClick={handleModifyDescription}
                        disabled={isLoading || isDisabled}
                        sx={createEditDescriptionStyle(description)}
                    >
                        <EditNoteIcon empty={empty} />
                    </IconButton>
                </span>
            </Tooltip>
        </>
    );
}
