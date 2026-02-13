import React from 'react';
import { Box, Stack } from '@mui/material';
import type { BoxProps } from '@mui/material';
import type { MenuCategory } from '../types';

interface MenuTabsProps extends BoxProps {
    categories: {
        id: MenuCategory;
        label: string;
        description: string;
    }[];
    activeCategory: MenuCategory;
    onCategoryChange: (category: MenuCategory) => void;
}

export const MenuTabs: React.FC<MenuTabsProps> = ({
    categories,
    activeCategory,
    onCategoryChange,
    ...props
}) => {
    return (
        <Box {...props}>
            <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={0}
                sx={{
                    borderBottom: '3px solid var(--color-smoke-dark)',
                    mb: 6,
                }}
            >
                {categories.map((category) => {
                    const isActive = category.id === activeCategory;

                    return (
                        <Box
                            key={category.id}
                            component="button"
                            onClick={() => onCategoryChange(category.id)}
                            sx={{
                                flex: 1,
                                background: 'transparent',
                                border: 'none',
                                borderRight: { xs: 'none', sm: '1px solid var(--color-smoke-dark)' },
                                borderBottom: { xs: '1px solid var(--color-smoke-dark)', sm: 'none' },
                                padding: '24px 32px',
                                cursor: 'pointer',
                                position: 'relative',
                                transition: 'all 0.3s ease',

                                // Active state
                                ...(isActive && {
                                    background: 'var(--color-bg-elevated)',

                                    '&::after': {
                                        content: '""',
                                        position: 'absolute',
                                        bottom: -3,
                                        left: 0,
                                        right: 0,
                                        height: '3px',
                                        background: 'var(--gradient-fire)',
                                        boxShadow: 'var(--shadow-ember)',
                                    },
                                }),

                                // Hover state
                                '&:hover': {
                                    background: 'var(--color-bg-elevated)',

                                    '& .tab-label': {
                                        textShadow: isActive
                                            ? '0 0 20px var(--color-ember-bright), 0 0 40px var(--color-ember-medium)'
                                            : '0 0 10px var(--color-ember-bright)',
                                    },
                                },

                                '&:last-child': {
                                    borderRight: 'none',
                                },
                            }}
                        >
                            {/* Label */}
                            <Box
                                className="tab-label"
                                sx={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: { xs: '24px', sm: '32px' },
                                    fontWeight: 700,
                                    letterSpacing: '0.1em',
                                    textTransform: 'uppercase',
                                    color: isActive ? 'var(--color-ember-bright)' : 'var(--color-smoke-light)',
                                    mb: 1,
                                    transition: 'all 0.3s ease',
                                    textShadow: isActive
                                        ? '0 0 20px var(--color-ember-bright), 0 0 40px var(--color-ember-medium)'
                                        : 'none',
                                }}
                            >
                                {category.label}
                            </Box>

                            {/* Description */}
                            <Box
                                sx={{
                                    fontFamily: 'var(--font-body)',
                                    fontSize: '14px',
                                    color: 'var(--color-smoke-medium)',
                                    letterSpacing: '0.05em',
                                }}
                            >
                                {category.description}
                            </Box>
                        </Box>
                    );
                })}
            </Stack>
        </Box>
    );
};
