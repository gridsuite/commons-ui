import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BaseUiMenu } from './custom-menu';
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
