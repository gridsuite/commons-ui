/**
 * Copyright (c) 2023, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { UUID } from 'node:crypto';
import { FieldValues, useForm } from 'react-hook-form';
import { FunctionComponent, ReactNode, useCallback, useEffect, useState } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { ObjectSchema } from 'yup';
import { Breakpoint } from '@mui/material';
import { CustomMuiDialog, CustomMuiDialogProps } from '../../../../components';
import { useSnackMessage, useTabs, UseTabsProps } from '../../../../hooks';
import { removeNullFields, snackWithFallback } from '../../../../utils';

export interface ModificationDialogProps<FormData extends FieldValues, ModificationData extends WithId> {
    open: CustomMuiDialogProps['open'];
    onClose: CustomMuiDialogProps['onClose'];
    titleId: CustomMuiDialogProps['titleId'];
    modificationUuid?: UUID;
    ModificationForm: FunctionComponent<any>;
    formSchema: ObjectSchema<FormData>;
    dtoToForm: (dto: ModificationData) => FormData;
    formToDto: (form: FormData, dto?: ModificationData) => Omit<ModificationData, 'uuid'>;
    errorHeaderId: string;
    isModification?: boolean;
    removeOptional?: boolean;
    unscrollableFullHeight?: boolean;
    dialogWidth?: Breakpoint;
    getExtraFormProps?: (dto: ModificationData) => Record<string, unknown>;
    tabsProps?: UseTabsProps<string | number>;
    subtitle?: ReactNode;
    onUpdated?: () => void;
    isReadOnly?: boolean;
    onCreate?: (dto: Omit<ModificationData, 'uuid'>) => Promise<unknown>;
    emptyFormData?: FormData;
    fetchModification: (modificationUuid: UUID) => Promise<Response>;
    updateModification: (params: { modificationUuid: UUID; body: string }) => Promise<unknown>;
}

interface WithId {
    uuid: UUID;
}

export function ModificationDialog<FormData extends FieldValues, ModificationData extends WithId>({
    open,
    onClose,
    titleId,
    ModificationForm,
    modificationUuid,
    formSchema,
    dtoToForm,
    formToDto,
    tabsProps,
    errorHeaderId,
    dialogWidth,
    isModification = false,
    removeOptional = true,
    unscrollableFullHeight = false,
    getExtraFormProps,
    subtitle,
    onUpdated,
    onCreate,
    emptyFormData,
    isReadOnly = false,
    fetchModification,
    updateModification,
}: Readonly<ModificationDialogProps<FormData, ModificationData>>) {
    const { snackError } = useSnackMessage();
    const [modificationData, setModificationData] = useState<ModificationData>();

    const formMethods = useForm<FormData>({
        resolver: yupResolver(formSchema) as any, // really difficult to type with yup inferred types
    });

    const { errors } = formMethods.formState;

    const useTabsReturn = useTabs({
        ...tabsProps,
        defaultTab: tabsProps?.defaultTab ?? 0,
        errors,
    });

    const creationMode = !modificationUuid && !!onCreate;

    useEffect(() => {
        if (creationMode && emptyFormData) {
            formMethods.reset(emptyFormData);
        }
    }, [creationMode, emptyFormData, formMethods]);

    useEffect(() => {
        if (modificationData) {
            formMethods.reset(dtoToForm(modificationData));
        }
    }, [formMethods, modificationData, dtoToForm]);

    useEffect(() => {
        if (!modificationUuid) {
            return;
        }
        fetchModification(modificationUuid)
            .then((res) => res.json())
            .then((res) => setModificationData(removeNullFields(res)))
            .catch((error) => {
                snackWithFallback(snackError, error, {
                    headerId: 'ModificationReadError',
                });
                onClose();
            });
    }, [modificationUuid, onClose, snackError, fetchModification]);

    const onSubmit = useCallback(
        async (form: FormData) => {
            try {
                if (modificationUuid) {
                    if (!modificationData) {
                        return;
                    }
                    await updateModification({
                        modificationUuid: modificationData.uuid,
                        body: JSON.stringify(formToDto(form, modificationData)),
                    });
                } else {
                    if (!onCreate) {
                        return;
                    }
                    await onCreate(formToDto(form));
                }
                onUpdated?.();
            } catch (error) {
                snackWithFallback(snackError, error, { headerId: errorHeaderId });
            }
        },
        [
            modificationUuid,
            modificationData,
            formToDto,
            onCreate,
            onUpdated,
            snackError,
            errorHeaderId,
            updateModification,
        ]
    );

    return (
        <CustomMuiDialog
            open={open}
            formContext={{
                ...formMethods,
                validationSchema: formSchema,
                removeOptional,
                isReadOnly,
            }}
            onClose={onClose}
            onSave={onSubmit}
            onValidationError={useTabsReturn?.onError}
            titleId={titleId}
            isDataFetching={modificationUuid && !modificationData}
            unscrollableFullHeight={unscrollableFullHeight}
            dialogWidth={dialogWidth}
            subtitle={subtitle}
        >
            <ModificationForm
                isModification={isModification}
                useTabsReturn={useTabsReturn}
                equipmentIdPrefilled={!creationMode}
                {...(modificationData && getExtraFormProps?.(modificationData))}
            />
        </CustomMuiDialog>
    );
}
