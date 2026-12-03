/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { render, screen } from '@testing-library/react';
import { IntlProvider } from 'react-intl';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { CustomFormProvider } from '../../provider/CustomFormProvider';
import { useCustomFormContext } from '../../provider/useCustomFormContext';
import { CountriesInput } from '../CountriesInput';

jest.mock('localized-countries', () => jest.requireActual('localized-countries/browser'));

const schema = yup.object({ countries: yup.array().of(yup.string().required()).required() });

function ContextValues() {
    const { isReadOnly, removeOptional, getValues } = useCustomFormContext();
    return <span>{`${isReadOnly}-${removeOptional}-${getValues('countries')[0]}`}</span>;
}

function CountryForm() {
    const methods = useForm({ defaultValues: { countries: ['DE'] } });
    return (
        <CustomFormProvider {...methods} validationSchema={schema} isReadOnly removeOptional>
            <CountriesInput name="countries" label="Countries" dataTestId="countries" />
            <ContextValues />
        </CustomFormProvider>
    );
}

function withLocale(locale: string) {
    return (
        <IntlProvider locale={locale} messages={{ Countries: 'Countries' }}>
            <CountryForm />
        </IntlProvider>
    );
}

describe('CountriesInput', () => {
    it('uses the intl locale and updates selected country labels when it changes', async () => {
        const { rerender } = render(withLocale('en-US'));
        expect(await screen.findByTestId('countries.DE')).toHaveTextContent('Germany');
        expect(screen.getByText('true-true-DE')).toBeInTheDocument();

        rerender(withLocale('fr-FR'));
        expect(await screen.findByTestId('countries.DE')).toHaveTextContent('Allemagne');
        rerender(withLocale('es-ES'));
        expect(await screen.findByTestId('countries.DE')).toHaveTextContent('Germany');
    });
});
