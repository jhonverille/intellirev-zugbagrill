import React from 'react';
import { AppBar, Toolbar, Container, Link, Typography, Stack, Button, IconButton, Box } from '@mui/material';
import { Link as RouterLink } from '@tanstack/react-router';
import { motion, MotionValue } from 'framer-motion';
import MenuIcon from '@mui/icons-material/Menu';

interface HeaderProps {
    headerBg: MotionValue<string>;
    headerBlur: MotionValue<string>;
    headerPadding: MotionValue<string>;
    navItems: string[];
    onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
    headerBg,
    headerBlur,
    headerPadding,
    navItems,
    onMenuClick
}) => {
    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                borderBottom: '3px solid var(--color-ember-bright)',
                zIndex: 1100,
                bgcolor: 'transparent',
                backgroundImage: 'none',
            }}
        >
            <motion.div
                style={{
                    backgroundColor: headerBg as any,
                    backdropFilter: headerBlur as any,
                    paddingBlock: headerPadding as any,
                }}
            >
                <Container maxWidth="lg">
                    <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
                        {/* Logo */}
                        <Link component={RouterLink as any} to="/" underline="none">
                            <Typography
                                variant="h5"
                                sx={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: { xs: 'var(--text-xl)', md: 'var(--text-3xl)' },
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

                        {/* Desktop Navigation */}
                        <Stack direction="row" spacing={4} sx={{ display: { xs: 'none', md: 'flex' } }}>
                            {navItems.map((item) => (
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

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Button
                                component={RouterLink}
                                to="/menu"
                                variant="contained"
                                sx={{
                                    display: { xs: 'none', sm: 'flex' },
                                    background: 'var(--gradient-fire)',
                                    color: '#000',
                                    fontFamily: 'var(--font-display)',
                                    fontSize: 'var(--text-lg)',
                                    fontWeight: 700,
                                    textTransform: 'uppercase',
                                    letterSpacing: 'var(--tracking-wide)',
                                    px: 4,
                                    py: 1,
                                    borderRadius: 0,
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

                            <IconButton
                                color="inherit"
                                aria-label="open drawer"
                                edge="start"
                                onClick={onMenuClick}
                                sx={{ display: { md: 'none' }, color: 'var(--color-ember-bright)' }}
                            >
                                <MenuIcon />
                            </IconButton>
                        </Box>
                    </Toolbar>
                </Container>
            </motion.div>
        </AppBar>
    );
};
