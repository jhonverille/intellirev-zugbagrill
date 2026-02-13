import React from 'react';
import Grid from '@mui/material/Grid2';
import type { Grid2Props } from '@mui/material/Grid2';

interface BrutalistGridProps extends Grid2Props {
    variant?: 'asymmetric-60-40' | 'asymmetric-70-30' | 'offset-grid';
    children?: React.ReactNode;
}

/**
 * BrutalistGrid - Asymmetric grid system for brutalist layouts
 * Breaks traditional symmetric grids with intentional imbalance
 */
export const BrutalistGrid: React.FC<BrutalistGridProps> = ({
    variant = 'asymmetric-60-40',
    children,
    ...props
}) => {
    const gridConfigs = {
        'asymmetric-60-40': {
            container: true,
            spacing: 4,
        },
        'asymmetric-70-30': {
            container: true,
            spacing: 3,
        },
        'offset-grid': {
            container: true,
            spacing: 6,
        },
    };

    return (
        <Grid {...gridConfigs[variant]} {...props}>
            {children}
        </Grid>
    );
};

// Export size configurations for child items
export const BrutalistGridSizes = {
    'asymmetric-60-40': {
        left: { xs: 12, md: 7 },
        right: { xs: 12, md: 5 },
    },
    'asymmetric-70-30': {
        left: { xs: 12, md: 8 },
        right: { xs: 12, md: 4 },
    },
    'offset-grid': {
        left: { xs: 12, md: 6 },
        right: { xs: 12, md: 6 },
    },
};
