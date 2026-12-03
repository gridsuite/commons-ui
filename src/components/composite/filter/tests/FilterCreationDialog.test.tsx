/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { render, screen } from '@testing-library/react';
import { IntlProvider } from 'react-intl';
import { FilterCreationDialog } from '../FilterCreationDialog';
import { FilterType } from '../constants/FilterConstants';

jest.mock('uuid', () => ({ v4: () => '00000000-0000-0000-0000-000000000000' }));
jest.mock('react-resizable-panels', () => ({}));
jest.mock('../../../../hooks/useSnackMessage', () => ({
    useSnackMessage: () => ({ snackError: jest.fn() }),
}));
jest.mock('../../../ui/dialogs/customMuiDialog/CustomMuiDialog', () => ({
    CustomMuiDialog: ({
        formContext,
        children,
    }: {
        formContext: Record<string, unknown>;
        children: React.ReactNode;
    }) => (
        <>
            <span data-testid="has-context-language">{String('language' in formContext)}</span>
            {children}
        </>
    ),
}));
jest.mock('../FilterForm', () => ({
    FilterForm: () => {
        const { useIntl: useMockIntl } = jest.requireActual<typeof import('react-intl')>('react-intl');
        return <span data-testid="intl-locale">{useMockIntl().locale}</span>;
    },
}));

it('accepts the legacy language prop without passing it to the form context', () => {
    render(
        <IntlProvider locale="fr-FR">
            <FilterCreationDialog
                open
                onClose={jest.fn()}
                language="en"
                filterType={FilterType.EXPLICIT_NAMING}
                isDeveloperMode={false}
            />
        </IntlProvider>
    );
    expect(screen.getByTestId('has-context-language')).toHaveTextContent('false');
    expect(screen.getByTestId('intl-locale')).toHaveTextContent('fr-FR');
});
