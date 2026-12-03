/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { render, screen } from '@testing-library/react';
import { IntlProvider } from 'react-intl';
import type { ValueEditorProps } from 'react-querybuilder';
import { CountryValueEditor } from '../CountryValueEditor';

jest.mock('localized-countries', () => jest.requireActual('localized-countries/browser'));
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

it('uses intl for country labels without requiring a form provider', async () => {
    const { rerender } = render(withLocale('en-US'));
    expect(await screen.findByText('Germany')).toBeInTheDocument();

    rerender(withLocale('fr-FR'));
    expect(await screen.findByText('Allemagne')).toBeInTheDocument();

    rerender(withLocale('es-ES'));
    expect(await screen.findByText('Germany')).toBeInTheDocument();
});
