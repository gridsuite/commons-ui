/**
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

const keepColorOnHighlight = {
    color: 'inherit',
    '&:hover, &[data-highlighted], &[data-popup-open]': {
        /* override attributes from Base Ui to avoid changing color on hover */
        color: 'inherit',
    },
} as const;

export const submenuFooterStyle = {
    subMenu: {
        pl: 1.5,
        mb: 0.5,
        ...keepColorOnHighlight,
    },
    subMenuChildren: {
        pl: 2,
        ...keepColorOnHighlight,
    },
};
