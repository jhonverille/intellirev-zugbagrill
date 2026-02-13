import React from 'react';
import { Box } from '@mui/material';
import type { BoxProps } from '@mui/material';

interface EmberGlowProps extends BoxProps {
    intensity?: 'subtle' | 'medium' | 'strong';
    animated?: boolean;
}

/**
 * EmberGlow - Wrapper component that adds ember-glow effect to text/elements
 */
export const EmberGlow: React.FC<EmberGlowProps> = ({
    children,
    intensity = 'medium',
    animated = false,
    sx,
    ...props
}) => {
    const glowStyles = {
        subtle: {
            textShadow: '0 0 20px rgba(255, 69, 0, 0.3)',
        },
        medium: {
            textShadow: '0 0 30px rgba(255, 69, 0, 0.5), 0 0 60px rgba(255, 69, 0, 0.2)',
        },
        strong: {
            textShadow: '0 0 40px rgba(255, 69, 0, 0.7), 0 0 80px rgba(255, 69, 0, 0.4), 0 0 120px rgba(255, 69, 0, 0.2)',
        },
    };

    return (
        <Box
            sx={{
                ...glowStyles[intensity],
                ...(animated && {
                    animation: 'ember-pulse 2s ease-in-out infinite',
                    '@keyframes ember-pulse': {
                        '0%, 100%': {
                            textShadow: glowStyles[intensity].textShadow,
                        },
                        '50%': {
                            textShadow: glowStyles.strong.textShadow,
                        },
                    },
                }),
                ...sx,
            }}
            {...props}
        >
            {children}
        </Box>
    );
};
