import React from 'react';
import { Box, Container, Stack, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { useSettings } from '~features/settings/hooks/useSettings';

export const Footer: React.FC = () => {
    const { settings } = useSettings();

    const currentYear = new Date().getFullYear();

    return (
        <Box
            component="footer"
            sx={{
                background: 'var(--gradient-fire-vertical)',
                color: '#000',
                py: 8,
                mt: 'auto',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0, 0, 0, 0.3)',
                    pointerEvents: 'none',
                },
            }}
        >
            <Container
                maxWidth="lg"
                component={motion.div}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                sx={{ position: 'relative', zIndex: 1 }}
            >
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={6} justifyContent="space-between">
                    <Box>
                        <Typography
                            variant="h6"
                            sx={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'var(--text-2xl)',
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                letterSpacing: 'var(--tracking-wide)',
                                mb: 2,
                                color: '#fff',
                            }}
                        >
                            {settings?.restaurantName || 'Zugba Grill'}
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{
                                fontFamily: 'var(--font-body)',
                                fontSize: 'var(--text-base)',
                                color: 'rgba(255, 255, 255, 0.9)',
                                maxWidth: '300px',
                            }}
                        >
                            {settings?.heroSubTitle || 'Authentic flavors, unforgettable experience.'}
                        </Typography>
                    </Box>

                    <Box>
                        <Typography
                            variant="subtitle1"
                            sx={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'var(--text-xl)',
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                mb: 1,
                                color: '#fff',
                            }}
                        >
                            Contact
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                            {settings?.address || '123 Street, City'}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                            {settings?.phone || '0912 345 6789'}
                        </Typography>
                    </Box>

                    <Box>
                        <Typography
                            variant="subtitle1"
                            sx={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'var(--text-xl)',
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                mb: 1,
                                color: '#fff',
                            }}
                        >
                            Ordering
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>GrabFood</Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>FoodPanda</Typography>
                    </Box>
                </Stack>

                <Typography
                    variant="caption"
                    sx={{
                        display: 'block',
                        mt: 6,
                        textAlign: 'center',
                        color: 'rgba(255, 255, 255, 0.7)',
                        fontFamily: 'var(--font-body)',
                    }}
                >
                    © {currentYear} {settings?.restaurantName || 'Zugba Grill'}. All rights reserved.
                </Typography>
            </Container>
        </Box>
    );
};
