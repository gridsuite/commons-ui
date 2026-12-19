import { Box, Stack } from '@mui/material';
import { ChevronRight } from '@mui/icons-material';
import type { ReactNode } from 'react';

export interface NestedMenuItemContentProps {
    label?: string;
    renderLabel?: () => ReactNode;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
}

export function NestedMenuItemContent({
    label,
    renderLabel,
    leftIcon,
    rightIcon,
}: Readonly<NestedMenuItemContentProps>) {
    return (
        <Stack direction="row" sx={{ alignItems: 'center', columnGap: 1, flex: 1, minWidth: 0 }}>
            {leftIcon}
            <Box sx={{ flexGrow: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {renderLabel ? renderLabel() : label}
            </Box>
            {rightIcon ?? <ChevronRight sx={{ flexShrink: 0 }} />}
        </Stack>
    );
}
