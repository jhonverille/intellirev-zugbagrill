import React from 'react';
import { Box, AppBar, Toolbar, Typography, Button, Container, Link, Stack } from '@mui/material';
import { Outlet, Link as RouterLink } from '@tanstack/react-router';
// Framer motion is used for page transitions in the router level, but we can add structural animations here
import { AnimatePresence } from 'framer-motion';

export const MainLayout: React.FC = () => {
    return (
        <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
            bgcolor: 'var(--color-bg-primary)',
            color: 'var(--color-smoke-light)',
        }}>
            {/* Brutalist Header */}
            <AppBar
                position="sticky"
                elevation={0}
                sx={{
                    bgcolor: 'rgba(10, 10, 10, 0.95)',
                    backdropFilter: 'blur(10px)',
                    borderBottom: '3px solid var(--color-ember-bright)', // Brutalist thick border
                }}
            >
                <Container maxWidth="lg">
                    <Toolbar disableGutters sx={{ justifyContent: 'space-between', py: 1 }}>
                        {/* Logo */}
                        <Link component={RouterLink as any} to="/" underline="none">
                            <Typography
                                variant="h5"
                                sx={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: 'var(--text-3xl)',
                                    fontWeight: 400,
                                    color: 'var(--color-ember-bright)',
                                    letterSpacing: 'var(--tracking-wide)',
                                    textTransform: 'uppercase',
                                    textShadow: 'var(--shadow-ember)',
                                    transition: 'text-shadow 0.3s ease',
                                    '&:hover': {
                                        textShadow: 'var(--shadow-ember-strong)',
                                    },
                                }}
                            >
                                Zugba Grill
                            </Typography>
                        </Link>

                        {/* Navigation */}
                        <Stack direction="row" spacing={4} sx={{ display: { xs: 'none', md: 'flex' } }}>
                            {['Home', 'Menu', 'About', 'Contact'].map((item) => (
                                <Link
                                    key={item}
                                    component={RouterLink as any}
                                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                                    sx={{
                                        fontFamily: 'var(--font-body)',
                                        fontSize: 'var(--text-base)',
                                        color: 'var(--color-smoke-light)',
                                        textDecoration: 'none',
                                        fontWeight: 600,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.05em',
                                        position: 'relative',
                                        transition: 'color 0.3s ease',
                                        '&:hover': {
                                            color: 'var(--color-ember-bright)',
                                        },
                                        '&::after': {
                                            content: '""',
                                            position: 'absolute',
                                            bottom: -4,
                                            left: 0,
                                            width: 0,
                                            height: '2px',
                                            bgcolor: 'var(--color-ember-bright)',
                                            transition: 'width 0.3s ease',
                                        },
                                        '&:hover::after': {
                                            width: '100%',
                                        },
                                    }}
                                >
                                    {item}
                                </Link>
                            ))}
                        </Stack>

                        {/* CTA Button */}
                        <Button
                            variant="contained"
                            sx={{
                                background: 'var(--gradient-fire)',
                                color: '#000',
                                fontFamily: 'var(--font-display)',
                                fontSize: 'var(--text-lg)',
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                letterSpacing: 'var(--tracking-wide)',
                                px: 4,
                                py: 1,
                                borderRadius: 0, // Brutalist: no rounded corners
                                boxShadow: 'var(--shadow-ember)',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    background: 'var(--gradient-fire)',
                                    transform: 'translateY(-2px)',
                                    boxShadow: 'var(--shadow-ember-strong)',
                                },
                            }}
                        >
                            Order Now
                        </Button>
                    </Toolbar>
                </Container>
            </AppBar>

            {/* Main Content */}
            <Box component="main" sx={{ flexGrow: 1 }}>
                <AnimatePresence mode="wait">
                    <Outlet />
                </AnimatePresence>
            </Box>

            {/* Fire Gradient Footer */}
            <Box
                component="footer"
                sx={{
                    background: 'var(--gradient-fire-vertical)',
                    color: '#000',
                    py: 8,
                    mt: 'auto',
                    position: 'relative',
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(0, 0, 0, 0.3)', // Darken gradient for readability
                        pointerEvents: 'none',
                    },
                }}
            >
                <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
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
                                Zugba Grill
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
                                Authentic flavors, unforgettable experience.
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
                            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>123 Street, City</Typography>
                            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>0912 345 6789</Typography>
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
                            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>UberEats</Typography>
                            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>DoorDash</Typography>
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
                        © {new Date().getFullYear()} Zugba Grill. All rights reserved.
                    </Typography>
                </Container>
            </Box>
        </Box>
    );
};
