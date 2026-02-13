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
            bgcolor: '#121212', // Dark background base
            color: '#fff'
        }}>
            {/* Header */}
            <AppBar position="sticky" sx={{ bgcolor: 'rgba(18, 18, 18, 0.95)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #333' }}>
                <Container maxWidth="lg">
                    <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
                        <Link component={RouterLink as any} to="/" underline="none">
                            <Typography variant="h5" sx={{
                                fontWeight: 800,
                                color: '#FF4500', // Red/Orange accent
                                letterSpacing: '-0.5px'
                            }}>
                                ZUGBA GRILL
                            </Typography>
                        </Link>

                        <Stack direction="row" spacing={3} sx={{ display: { xs: 'none', md: 'flex' } }}>
                            {['Home', 'Menu', 'About', 'Contact'].map((item) => (
                                <Link
                                    key={item}
                                    component={RouterLink as any}
                                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                                    sx={{ color: '#fff', textDecoration: 'none', fontWeight: 500, '&:hover': { color: '#FF4500' } }}
                                >
                                    {item}
                                </Link>
                            ))}
                        </Stack>

                        <Button
                            variant="contained"
                            sx={{
                                bgcolor: '#FF4500',
                                borderRadius: '50px',
                                fontWeight: 700,
                                textTransform: 'none',
                                '&:hover': { bgcolor: '#FF6347' }
                            }}
                        >
                            Order Now
                        </Button>
                    </Toolbar>
                </Container>
            </AppBar>

            {/* Main Content Area */}
            <Box component="main" sx={{ flexGrow: 1 }}>
                <AnimatePresence mode="wait">
                    {/* Outlet content will be animated at the route level */}
                    <Outlet />
                </AnimatePresence>
            </Box>

            {/* Footer - Bold Red Background as requested */}
            <Box component="footer" sx={{ bgcolor: '#8B0000', color: '#fff', py: 6, mt: 'auto' }}>
                <Container maxWidth="lg">
                    <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} justifyContent="space-between">
                        <Box>
                            <Typography variant="h6" fontWeight="bold" gutterBottom>ZUGBA GRILL</Typography>
                            <Typography variant="body2" sx={{ opacity: 0.8 }}>
                                Authentic flavors, unforgettable experience.
                            </Typography>
                        </Box>
                        <Box>
                            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>Contact</Typography>
                            <Typography variant="body2">123 Street, City</Typography>
                            <Typography variant="body2">0912 345 6789</Typography>
                        </Box>
                        <Box>
                            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>Ordering</Typography>
                            <Typography variant="body2">UberEats</Typography>
                            <Typography variant="body2">DoorDash</Typography>
                        </Box>
                    </Stack>
                    <Typography variant="caption" sx={{ display: 'block', mt: 4, opacity: 0.6, textAlign: 'center' }}>
                        © {new Date().getFullYear()} Zugba Grill. All rights reserved.
                    </Typography>
                </Container>
            </Box>
        </Box>
    );
};
