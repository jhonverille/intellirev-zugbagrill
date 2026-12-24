import React from 'react';
import { Box } from '@mui/material';
import type { BoxProps } from '@mui/material';
import { motion } from 'framer-motion';

interface CharredEdgeProps extends BoxProps {
    src: string;
    alt: string;
    intensity?: 'light' | 'medium' | 'strong';
    loading?: 'eager' | 'lazy';
}

// Unsplash sends a smaller modern format when asked to pick the best one for the browser.
const optimizeSrc = (src: string) =>
    src.startsWith('https://images.unsplash.com/') && src.includes('?') && !src.includes('auto=')
        ? `${src}&auto=format`
        : src;

/**
 * CharredEdge - Image component with brutalist charred-edge treatment
 * Creates a distinctive burned/seared effect around images
 */
export const CharredEdge: React.FC<CharredEdgeProps> = ({
    src,
    alt,
    intensity = 'medium',
    loading,
    sx,
    ...props
}) => {
    const filterIntensity = {
        light: 'drop-shadow(0 0 8px rgba(255, 69, 0, 0.3))',
        medium: 'drop-shadow(0 0 16px rgba(255, 69, 0, 0.5)) contrast(1.1)',
        strong: 'drop-shadow(0 0 24px rgba(255, 69, 0, 0.7)) contrast(1.2) saturate(1.1)',
    };

    return (
        <Box
            component={motion.div}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            sx={{
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(135deg, rgba(255,69,0,0.1) 0%, transparent 50%)',
                    pointerEvents: 'none',
                    zIndex: 1,
                },
                ...sx,
            }}
            {...props}
        >
            <Box
                component="img"
                loading={loading}
                src={optimizeSrc(src)}
                alt={alt}
                onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=90'; // Fallback to a nice dark fire/grill image
                }}
                sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: filterIntensity[intensity],
                    clipPath: 'polygon(2% 0%, 100% 0%, 98% 100%, 0% 100%)',
                    transition: 'filter 0.3s ease',
                    bgcolor: 'rgba(255, 255, 255, 0.05)', // Subtle placeholder while loading
                    '&:hover': {
                        filter: `${filterIntensity[intensity]} brightness(1.1)`,
                    },
                }}
            />
        </Box>
    );
};
