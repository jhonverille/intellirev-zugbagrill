import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import { CharredEdge } from '~components/primitives/CharredEdge';
import { EmberGlow } from '~components/primitives/EmberGlow';
import type { MenuItem as MenuItemType } from '../types';

interface MenuItemProps {
    item: MenuItemType;
    index: number;
}

export const MenuItem: React.FC<MenuItemProps> = ({ item, index }) => {
    return (
        <Box
            component={motion.div}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            sx={{
                position: 'relative',
                background: 'var(--color-bg-secondary)',
                border: '2px solid var(--color-smoke-dark)',
                overflow: 'hidden',
                transition: 'all 0.3s ease',

                '&:hover': {
                    borderColor: 'var(--color-ember-bright)',
                    transform: 'translateY(-4px)',
                    boxShadow: 'var(--shadow-ember)',

                    '& .menu-item-image': {
                        transform: 'scale(1.05)',
                    },

                    '& .menu-item-price': {
                        textShadow: '0 0 10px var(--color-ember-bright)',
                    },
                },
            }}
        >
            {/* Popular Badge */}
            {item.isPopular && (
                <Box
                    sx={{
                        position: 'absolute',
                        top: 16,
                        right: 16,
                        zIndex: 2,
                        background: 'var(--gradient-fire)',
                        padding: '4px 12px',
                        fontFamily: 'var(--font-display)',
                        fontSize: '12px',
                        letterSpacing: '0.1em',
                        color: '#000',
                        fontWeight: 700,
                    }}
                >
                    POPULAR
                </Box>
            )}

            {/* Image */}
            <Box
                sx={{
                    position: 'relative',
                    height: '240px',
                    overflow: 'hidden',
                }}
            >
                <CharredEdge
                    src={item.image}
                    alt={item.name}
                    intensity="medium"
                    className="menu-item-image"
                    sx={{
                        transition: 'transform 0.3s ease',
                    }}
                />
            </Box>

            {/* Content */}
            <Box sx={{ p: 3 }}>
                {/* Name & Price */}
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="flex-start"
                    sx={{ mb: 2 }}
                >
                    <Typography
                        variant="h5"
                        sx={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '28px',
                            letterSpacing: '0.05em',
                            textTransform: 'uppercase',
                            color: 'var(--color-smoke-light)',
                            flex: 1,
                        }}
                    >
                        {item.name}
                    </Typography>

                    <EmberGlow intensity="subtle">
                        <Typography
                            className="menu-item-price"
                            sx={{
                                fontFamily: 'var(--font-display)',
                                fontSize: '32px',
                                color: 'var(--color-ember-bright)',
                                ml: 2,
                                transition: 'text-shadow 0.3s ease',
                            }}
                        >
                            ${item.price}
                        </Typography>
                    </EmberGlow>
                </Stack>

                {/* Description */}
                <Typography
                    sx={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '14px',
                        lineHeight: 1.6,
                        color: 'var(--color-smoke-medium)',
                        mb: 2,
                    }}
                >
                    {item.description}
                </Typography>

                {/* Tags */}
                <Stack direction="row" spacing={1}>
                    {item.isSpicy && (
                        <Box
                            sx={{
                                padding: '4px 8px',
                                border: '1px solid var(--color-ember-bright)',
                                fontFamily: 'var(--font-body)',
                                fontSize: '11px',
                                letterSpacing: '0.05em',
                                color: 'var(--color-ember-bright)',
                                textTransform: 'uppercase',
                            }}
                        >
                            🌶️ Spicy
                        </Box>
                    )}

                    {item.isVegetarian && (
                        <Box
                            sx={{
                                padding: '4px 8px',
                                border: '1px solid #4CAF50',
                                fontFamily: 'var(--font-body)',
                                fontSize: '11px',
                                letterSpacing: '0.05em',
                                color: '#4CAF50',
                                textTransform: 'uppercase',
                            }}
                        >
                            🌱 Vegetarian
                        </Box>
                    )}
                </Stack>
            </Box>
        </Box>
    );
};
