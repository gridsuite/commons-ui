/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BaseUiMenu } from './base-ui-menu';
import { CustomMenuItem, CustomNestedMenuItem } from './custom-nested-menu';

describe('CustomNestedMenuItem', () => {
    it('opens a Base UI submenu on hover', async () => {
        const user = userEvent.setup();

        render(
            <BaseUiMenu open anchorEl={document.body}>
                <CustomNestedMenuItem label="Parent">
                    <CustomMenuItem>Child</CustomMenuItem>
                </CustomNestedMenuItem>
            </BaseUiMenu>
        );

        await user.hover(screen.getByText('Parent'));

        expect(await screen.findByText('Child')).not.toBeNull();
    });
});
