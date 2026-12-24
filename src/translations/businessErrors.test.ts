/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { describe, expect, it } from '@jest/globals';
import { businessErrorsEn } from './en/businessErrorsEn';
import { businessErrorsFr } from './fr/businessErrorsFr';

const studyConfigErrors = [
    { key: 'studyConfig.networkVisualizationParam.notFound', parameters: ['parametersId'] },
    { key: 'studyConfig.panel.notFound', parameters: ['panelId'] },
    { key: 'studyConfig.spreadsheetConfigCollection.notFound', parameters: ['spreadsheetConfigId'] },
    { key: 'studyConfig.spreadsheetConfig.notFound', parameters: ['spreadsheetConfigId'] },
    { key: 'studyConfig.spreadsheetConfig.notFoundInCollection', parameters: [] },
    { key: 'studyConfig.spreadsheetColumn.notFound', parameters: ['columnId'] },
    { key: 'studyConfig.workspacesConfig.notFound', parameters: ['workspacesConfigId'] },
    { key: 'studyConfig.workspaces.notFound', parameters: ['workspacesId'] },
    { key: 'studyConfig.wrongSpreadsheetConfigOrder', parameters: [] },
    { key: 'studyConfig.failToReadConfig', parameters: ['message', 'type'] },
    { key: 'studyConfig.panelIsNoTNadPanel', parameters: ['panelId'] },
    { key: 'studyConfig.unknownDiagramLayout', parameters: ['type'] },
] as const;

const placeholders = (message: string): string[] => [...message.matchAll(/\{(\w+)\}/g)].map(([, name]) => name).sort();

const studyConfigKeys = (translations: Record<string, string>): string[] =>
    Object.keys(translations)
        .filter((key) => key.startsWith('studyConfig.'))
        .sort();

describe('study-config business error translations', () => {
    it.each(studyConfigErrors)('provides matching parameters for $key', ({ key, parameters }) => {
        expect(businessErrorsEn[key]).toBeDefined();
        expect(businessErrorsFr[key]).toBeDefined();
        expect(placeholders(businessErrorsEn[key])).toEqual([...parameters].sort());
        expect(placeholders(businessErrorsFr[key])).toEqual([...parameters].sort());
    });

    it('translates exactly the study-config business error codes in both languages', () => {
        const expectedKeys = studyConfigErrors.map(({ key }) => key).sort();
        expect(studyConfigKeys(businessErrorsEn)).toEqual(expectedKeys);
        expect(studyConfigKeys(businessErrorsFr)).toEqual(expectedKeys);
    });

    it('no longer provides the generic not-found translation', () => {
        expect(businessErrorsEn).not.toHaveProperty(['studyConfig.element.notFound']);
        expect(businessErrorsFr).not.toHaveProperty(['studyConfig.element.notFound']);
    });
});
