/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Apps } from '@mui/icons-material';
import { useIntl } from 'react-intl';
import { OtherAppRedirection } from './OtherAppRedirection';
import { MinimizedSubMenuHeader } from '../common/MinimizedSubMenuHeader';
import { submenuFooterStyle } from '../common/submenu-footer.style';
import { Metadata } from '../../../../utils';
import { BaseUiMenubar } from '../../../../components/ui/menus/base-ui-menu';

export function ApplicationMenu({
    isMinimized,
    appsAndUrls,
}: Readonly<{ isMinimized: boolean; appsAndUrls: Metadata[] }>) {
    const intl = useIntl();
    const applicationLabel = intl.formatMessage({ id: 'top-bar/myApps' });
    return (
        <BaseUiMenubar label={!isMinimized ? applicationLabel : ''} leftIcon={<Apps />} sx={submenuFooterStyle.subMenu}>
            {isMinimized && <MinimizedSubMenuHeader label={applicationLabel} />}

            {appsAndUrls
                ?.filter((item) => !item.hiddenInAppsMenu)
                .map((item) => (
                    <OtherAppRedirection key={item.name} app={item} />
                ))}
        </BaseUiMenubar>
    );
}
