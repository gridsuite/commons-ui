/**
 * Copyright (c) 2023, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { ListItemText, Typography } from '@mui/material';
import { FormattedMessage } from 'react-intl';
import { CustomMenuItem } from './base-ui-menu/custom-nested-menu';

interface ChildMenuItemProps {
    item: {
        id: string;
        action: () => void;
        disabled: boolean;
    };
}

export function ChildMenuItem({ item }: Readonly<ChildMenuItemProps>) {
    return (
        <CustomMenuItem onClick={item.action} disabled={item.disabled}>
            <ListItemText
                sx={{ my: 0 }}
                primary={
                    <Typography>
                        <FormattedMessage id={item.id} />
                    </Typography>
                }
            />
        </CustomMenuItem>
    );
}
