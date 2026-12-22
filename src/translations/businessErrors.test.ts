/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { describe, expect, it } from '@jest/globals';
import { businessErrorsEn } from './en/businessErrorsEn';
import { businessErrorsFr } from './fr/businessErrorsFr';

const studyConfigNotFoundErrors = [
    { key: 'studyConfig.spreadsheetConfig.notFound', parameters: ['elementId'] },
    { key: 'studyConfig.spreadsheetConfigCollection.notFound', parameters: ['elementId'] },
    { key: 'studyConfig.spreadsheetColumn.notFound', parameters: ['elementId'] },
    { key: 'studyConfig.spreadsheetConfigInCollection.notFound', parameters: ['collectionId', 'elementId'] },
    { key: 'studyConfig.workspacesConfig.notFound', parameters: ['elementId'] },
    { key: 'studyConfig.workspace.notFound', parameters: ['elementId'] },
    { key: 'studyConfig.panel.notFound', parameters: ['elementId'] },
    { key: 'studyConfig.networkVisualizationParam.notFound', parameters: ['elementId'] },
] as const;

const placeholders = (message: string): string[] => [...message.matchAll(/\{(\w+)\}/g)].map(([, name]) => name).sort();

describe('study-config business error translations', () => {
    it.each(studyConfigNotFoundErrors)('provides matching parameters for $key', ({ key, parameters }) => {
        expect(businessErrorsEn[key]).toBeDefined();
        expect(businessErrorsFr[key]).toBeDefined();
        expect(placeholders(businessErrorsEn[key])).toEqual([...parameters].sort());
        expect(placeholders(businessErrorsFr[key])).toEqual([...parameters].sort());
    });

    it('keeps the legacy generic not-found translation available', () => {
        expect(businessErrorsEn['studyConfig.element.notFound']).toBeDefined();
        expect(businessErrorsFr['studyConfig.element.notFound']).toBeDefined();
        expect(placeholders(businessErrorsEn['studyConfig.element.notFound'])).toEqual(['element', 'elementId']);
        expect(placeholders(businessErrorsFr['studyConfig.element.notFound'])).toEqual(['element', 'elementId']);
    });
});
