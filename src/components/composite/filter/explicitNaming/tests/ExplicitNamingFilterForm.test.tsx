/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { render, screen } from '@testing-library/react';
import { type FieldValues, useForm } from 'react-hook-form';
import { IntlProvider } from 'react-intl';
import * as yup from 'yup';
import { CustomFormProvider } from '../../../../ui/reactHookForm/provider/CustomFormProvider';
import { FieldConstants } from '../../../../../utils';
import { FILTER_EQUIPMENTS_ATTRIBUTES } from '../ExplicitNamingFilterConstants';
import { ExplicitNamingFilterForm } from '../ExplicitNamingFilterForm';

jest.mock('uuid', () => ({ v4: () => '00000000-0000-0000-0000-000000000000' }));
jest.mock('../../../../../hooks/useSnackMessage', () => ({
    useSnackMessage: () => ({ snackError: jest.fn() }),
}));
jest.mock('../../../../ui', () => ({
    useCustomFormContext: jest.requireActual('../../../../ui/reactHookForm/provider/useCustomFormContext')
        .useCustomFormContext,
    CsvDownloadButton: ({ language }: { language: string }) => <span data-testid="download-language">{language}</span>,
    CsvPicker: ({ language }: { language: string }) => <span data-testid="picker-language">{language}</span>,
}));
jest.mock('../../../agGridTable/CustomAgGridTable', () => ({
    CustomAgGridTable: ({ csvProps }: { csvProps: { language: string } }) => (
        <span data-testid="grid-language">{csvProps.language}</span>
    ),
}));
jest.mock('../../../../ui/reactHookForm/selectInputs/InputWithPopupConfirmation', () => ({
    InputWithPopupConfirmation: () => null,
}));

function FilterForm() {
    const methods = useForm<FieldValues>({
        defaultValues: {
            [FieldConstants.EQUIPMENT_TYPE]: 'LINE',
            [FILTER_EQUIPMENTS_ATTRIBUTES]: [],
        },
    });
    return (
        <CustomFormProvider {...methods} validationSchema={yup.object()}>
            <ExplicitNamingFilterForm isEditing={false} />
        </CustomFormProvider>
    );
}

function withLocale(locale: string) {
    return (
        <IntlProvider locale={locale} messages={{ equipmentId: 'Equipment ID', filterCsvFileName: 'Filter' }}>
            <FilterForm />
        </IntlProvider>
    );
}

it('passes the normalized intl locale to every filter CSV action and updates it on locale changes', () => {
    const { rerender } = render(withLocale('fr-FR'));
    const expectedComponents = ['download-language', 'picker-language', 'grid-language'];
    expectedComponents.forEach((id) => {
        expect(screen.getByTestId(id)).toHaveTextContent('fr');
    });

    rerender(withLocale('en-US'));
    expectedComponents.forEach((id) => {
        expect(screen.getByTestId(id)).toHaveTextContent('en');
    });
});
