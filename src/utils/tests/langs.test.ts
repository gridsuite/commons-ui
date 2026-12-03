/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { getCsvDelimiter, getLanguageFromLocale } from '../langs';

describe('getLanguageFromLocale', () => {
    it.each([
        ['fr', 'fr', ';'],
        ['fr-FR', 'fr', ';'],
        ['fr_CA', 'fr', ';'],
        ['en', 'en', ','],
        ['en-US', 'en', ','],
        ['es-ES', 'en', ','],
    ])('maps %s to %s and CSV separator %s', (locale, expectedLanguage, expectedSeparator) => {
        const language = getLanguageFromLocale(locale);
        expect(language).toBe(expectedLanguage);
        expect(getCsvDelimiter(language)).toBe(expectedSeparator);
    });
});
