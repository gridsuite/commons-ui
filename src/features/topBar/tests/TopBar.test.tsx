/**
 * Copyright (c) 2022, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { render } from '@testing-library/react';
import { IntlProvider } from 'react-intl';

import { red } from '@mui/material/colors';
import { createTheme, ThemeProvider } from '@mui/material';
import { expect, it, jest } from '@jest/globals';
import { User } from 'oidc-client-ts';
import { TopBar } from '../TopBar';
import { Metadata } from '../../../index';

import PowsyblLogo from './powsybl_logo.svg?react';
import { LANG_ENGLISH } from '../../../utils/langs';
import { topBarEn } from '../../../translations/en';

const apps: Metadata[] = [
    {
        name: 'App1',
        url: '/app1',
        appColor: 'blue',
        hiddenInAppsMenu: false,
        hiddenUserInformation: false,
    },
    {
        name: 'App2',
        url: '/app2',
        appColor: 'green',
        hiddenInAppsMenu: true,
        hiddenUserInformation: true,
    },
];

const theme = createTheme({
    palette: {
        primary: {
            main: red[500],
        },
    },
});

it('renders', async () => {
    window.matchMedia = jest.fn().mockReturnValue({
        matches: true,
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
    }) as unknown as typeof window.matchMedia;
    global.fetch = jest.fn(() => Promise.resolve({ json: () => Promise.resolve({ environment: 'DEV' }) } as Response));
    const mockUser = new User({
        profile: {
            name: 'John Doe',
            iss: 'issuer',
            sub: 'sub',
            aud: 'aud',
            exp: 213443,
            iat: 3214324,
        },
        id_token: 'id_token',
        access_token: 'access_token',
        token_type: 'Bearer',
        scope: 'scope',
        expires_at: 123343,
        session_state: null,
    });
    const { container, findByText } = render(
        <ThemeProvider theme={theme}>
            <IntlProvider locale="en" messages={topBarEn}>
                <TopBar
                    appName="Demo"
                    appColor="#808080"
                    appLogo={<PowsyblLogo />}
                    developerMode={false}
                    onDeveloperModeClick={() => {}}
                    onLogoutClick={() => {}}
                    onLogoClick={() => {}}
                    userProfile={mockUser.profile}
                    appsAndUrls={apps}
                    language={LANG_ENGLISH}
                    onLanguageClick={() => {}}
                >
                    <p>testchild</p>
                </TopBar>
            </IntlProvider>
        </ThemeProvider>
    );
    expect(container.textContent).toContain('GridDemotestchildJD');
    expect(await findByText('DEV')).toBeTruthy();
});
