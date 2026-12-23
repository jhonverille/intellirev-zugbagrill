import React, { useState } from 'react';
import { Box } from '@mui/material';
import { Outlet, useLocation } from '@tanstack/react-router';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Header } from './layout/Header';
import { Footer } from './layout/Footer';
import { MobileDrawer } from './layout/MobileDrawer';

export const MainLayout: React.FC = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();
    const { scrollY } = useScroll();

    const headerBg = useTransform(
        scrollY,
        [0, 50],
        ['rgba(10, 10, 10, 0)', 'rgba(10, 10, 10, 0.9)']
    );
    const blurValue = useTransform(scrollY, [0, 50], [0, 20]);
    const headerBlur = useTransform(blurValue, (v) => `blur(${v}px)`);
    const headerPadding = useTransform(scrollY, [0, 50], ['16px', '8px']);

    const navItems = ['Home', 'Menu', 'About', 'Contact'];
    const isAdminPath = location.pathname.startsWith('/admin');

    const handleToggleDrawer = (open: boolean) => () => {
        setMobileOpen(open);
    };

    return (
        <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
            color: 'var(--color-smoke-light)',
            // Public pages stay transparent so the textured background on <body> shows.
            bgcolor: isAdminPath ? '#0a0a0a' : 'transparent'
        }}>
            {!isAdminPath && (
                <Header
                    headerBg={headerBg}
                    headerBlur={headerBlur}
                    headerPadding={headerPadding}
                    navItems={navItems}
                    onMenuClick={handleToggleDrawer(true)}
                />
            )}

            {!isAdminPath && (
                <MobileDrawer
                    open={mobileOpen}
                    onClose={handleToggleDrawer(false)}
                    navItems={navItems}
                />
            )}

            <Box component="main" sx={{ flexGrow: 1 }}>
                {/* No exit animation: Outlet already shows the new page while the old
                    wrapper fades out, so the page would mount twice and lose its state. */}
                <motion.div
                    key={location.pathname}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                >
                    <Outlet />
                </motion.div>
            </Box>

            {!isAdminPath && <Footer />}
        </Box>
    );
};
