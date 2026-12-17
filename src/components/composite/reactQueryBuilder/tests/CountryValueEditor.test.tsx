/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { render, screen } from '@testing-library/react';
import { IntlProvider } from 'react-intl';
import type { ValueEditorProps } from 'react-querybuilder';
import { useLocalizedCountries } from '../../../../hooks';
import { CountryValueEditor } from '../CountryValueEditor';

jest.mock('localized-countries', () => jest.requireActual('localized-countries/browser'));
jest.mock('../../../../hooks/useLocalizedCountries', () => {
    const actual = jest.requireActual('../../../../hooks/useLocalizedCountries');
    return { useLocalizedCountries: jest.fn(actual.useLocalizedCountries) };
});
jest.mock('../../../../services', () => ({
    fetchFavoriteAndDefaultCountries: () => Promise.resolve({ favoriteCountries: [], defaultCountry: null }),
}));
jest.mock('../AutocompleteWithFavorites', () => ({
    AutocompleteWithFavorites: ({
        value,
        getOptionLabel,
    }: {
        value: string;
        getOptionLabel: (value: string) => string;
    }) => <span>{getOptionLabel(value)}</span>,
}));

const props: ValueEditorProps = {
    value: 'DE',
    field: 'country',
    operator: '=',
    valueSource: 'value',
    path: [0],
    level: 1,
    fieldData: { name: 'country', label: 'Country', value: 'country' },
    rule: { field: 'country', operator: '=', value: 'DE' },
    schema: {} as ValueEditorProps['schema'],
    handleOnChange: jest.fn(),
};

function withLocale(locale: string) {
    return (
        <IntlProvider locale={locale}>
            <CountryValueEditor {...props} />
        </IntlProvider>
    );
}

it('uses the intl locale for countries without requiring a form provider', async () => {
    const { rerender } = render(withLocale('en-US'));

    expect(await screen.findByText('Germany')).toBeInTheDocument();
    expect(useLocalizedCountries).toHaveBeenLastCalledWith('en');

    rerender(withLocale('fr-FR'));

    expect(useLocalizedCountries).toHaveBeenLastCalledWith('fr');
    expect(await screen.findByText('Allemagne')).toBeInTheDocument();
});
