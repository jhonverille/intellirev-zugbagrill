import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { Box, Container, Typography } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { motion } from 'framer-motion';
import { EmberGlow } from '~components/primitives/EmberGlow';
import { MenuTabs } from '~features/menu/components/MenuTabs';
import { MenuItem } from '~features/menu/components/MenuItem';
import { menuData } from '~features/menu/data/menuData';
import { SEO } from '~components/SEO';
import { useMenu } from '~features/menu/hooks/useMenu';
import type { MenuCategory } from '~features/menu/types';
import { CircularProgress } from '@mui/material';

export const Route = createFileRoute('/menu')({
    component: Menu,
});

function Menu() {
    const { menuItems, isLoading } = useMenu();
    const [activeCategory, setActiveCategory] = useState<MenuCategory>('grilled');

    const filteredItems = menuItems.filter(
        (item) => item.category.toLowerCase() === activeCategory.toLowerCase() && item.isAvailable !== false
    );

    return (
        <Box
            sx={{
                minHeight: '100vh',
                pt: 8,
                pb: 12,
            }}
        >
            <SEO title="Menu" />
            <Container maxWidth="lg">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <Box sx={{ mb: 8, textAlign: 'center' }}>
                        <EmberGlow intensity="strong" animated>
                            <Typography
                                variant="h1"
                                sx={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: { xs: '48px', md: '72px' },
                                    fontWeight: 700,
                                    letterSpacing: '0.1em',
                                    textTransform: 'uppercase',
                                    color: 'var(--color-smoke-light)',
                                    mb: 2,
                                }}
                            >
                                Our Menu
                            </Typography>
                        </EmberGlow>

                        <Typography
                            sx={{
                                fontFamily: 'var(--font-body)',
                                fontSize: { xs: '16px', md: '18px' },
                                color: 'var(--color-smoke-medium)',
                                maxWidth: '600px',
                                mx: 'auto',
                            }}
                        >
                            Explore our selection of flame-grilled perfection, crispy delights, and fresh creations
                        </Typography>
                    </Box>
                </motion.div>

                {/* Tabs */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 }}
                >
                    <MenuTabs
                        categories={menuData.categories}
                        activeCategory={activeCategory}
                        onCategoryChange={setActiveCategory}
                    />
                </motion.div>

                {/* Menu Items Grid */}
                {isLoading ? (
                    <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                        <CircularProgress sx={{ color: 'var(--color-ember-bright)' }} />
                    </Box>
                ) : (
                    <Grid container spacing={4}>
                        {filteredItems.map((item, index) => (
                            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.id}>
                                <MenuItem item={item} index={index} />
                            </Grid>
                        ))}
                    </Grid>
                )}

                {/* Empty State */}
                {filteredItems.length === 0 && (
                    <Box
                        sx={{
                            textAlign: 'center',
                            py: 12,
                        }}
                    >
                        <Typography
                            sx={{
                                fontFamily: 'var(--font-display)',
                                fontSize: '32px',
                                color: 'var(--color-smoke-medium)',
                                letterSpacing: '0.1em',
                            }}
                        >
                            NO ITEMS IN THIS CATEGORY
                        </Typography>
                    </Box>
                )}
            </Container>
        </Box>
    );
}
