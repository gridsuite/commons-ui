/**
 * Copyright (c) 2025, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import type { UUID } from 'node:crypto';
import type { UserProfile } from 'oidc-client-ts';
import { GsLang } from '../../../utils';
import { BuildStatus } from '../../node/constant';

export interface ParametersEditionDialogProps {
    id: UUID;
    open: boolean;
    onClose: () => void;
    titleId: string;
    name: string;
    description: string | null;
    activeDirectory: UUID;
    isRootNode?: boolean;
    /** @deprecated The language is taken from IntlProvider. */
    language?: GsLang;
    userProfile: UserProfile | null;
    globalBuildStatus?: BuildStatus;
    isDeveloperMode?: boolean;
}
