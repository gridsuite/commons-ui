/**
 * Copyright (c) 2024, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';
import { FormattedMessage } from 'react-intl';
import type { ButtonProps, DialogProps } from '@mui/material';
import { CancelButton } from '../../../ui/reactHookForm/utils/CancelButton';

export interface PopupConfirmationDialogProps {
    title?: string;
    message: string;
    isTranslationNeeded?: boolean;
    validateButtonLabel?: string;
    openConfirmationPopup: boolean;
    setOpenConfirmationPopup: (value: boolean) => void;
    handlePopupConfirmation: () => void;
    dialogProps?: Omit<DialogProps, 'open' | 'children'>;
    validateButtonProps?: Omit<ButtonProps, 'children' | 'onClick'>;
}

export function PopupConfirmationDialog({
    title,
    message,
    isTranslationNeeded = true,
    validateButtonLabel,
    openConfirmationPopup,
    setOpenConfirmationPopup,
    handlePopupConfirmation,
    dialogProps,
    validateButtonProps,
}: PopupConfirmationDialogProps) {
    return (
        <Dialog aria-labelledby="dialog-title-change-equipment-type" {...dialogProps} open={openConfirmationPopup}>
            <DialogTitle id="dialog-title-change-equipment-type">
                {title ? <FormattedMessage id={title} /> : 'Confirmation'}
            </DialogTitle>
            <DialogContent>
                <DialogContentText>
                    {message && (isTranslationNeeded ? <FormattedMessage id={message} /> : message)}
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <CancelButton onClick={() => setOpenConfirmationPopup(false)} />
                <Button variant="outlined" {...validateButtonProps} onClick={handlePopupConfirmation}>
                    <FormattedMessage id={validateButtonLabel ?? 'validate'} />
                </Button>
            </DialogActions>
        </Dialog>
    );
}
