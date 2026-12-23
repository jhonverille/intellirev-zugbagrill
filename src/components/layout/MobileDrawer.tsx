import React from 'react';
import { Drawer, Box, IconButton, List, ListItem, ListItemButton, ListItemText, Button } from '@mui/material';
import { Link as RouterLink } from '@tanstack/react-router';
import CloseIcon from '@mui/icons-material/Close';

interface MobileDrawerProps {
    open: boolean;
    onClose: () => void;
    navItems: string[];
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({ open, onClose, navItems }) => {
    return (
        <Drawer
            anchor="right"
            open={open}
            onClose={onClose}
            PaperProps={{
                sx: {
                    width: '100%',
                    maxWidth: 300,
                    bgcolor: 'rgba(10, 10, 10, 0.95)',
                    backdropFilter: 'blur(10px)',
                    color: 'var(--color-smoke-light)',
                    borderLeft: '1px solid var(--color-ember-bright)',
                }
            }}
        >
            <Box sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 4 }}>
                    <IconButton onClick={onClose} sx={{ color: 'var(--color-smoke-light)' }}>
                        <CloseIcon />
                    </IconButton>
                </Box>
                <List>
                    {navItems.map((item) => (
                        <ListItem key={item} disablePadding>
                            <ListItemButton
                                component={RouterLink as any}
                                to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                                onClick={onClose}
                                sx={{ py: 2 }}
                            >
                                <ListItemText
                                    primary={item}
                                    primaryTypographyProps={{
                                        fontFamily: 'var(--font-display)',
                                        fontSize: 'var(--text-2xl)',
                                        textTransform: 'uppercase',
                                        letterSpacing: 'var(--tracking-wide)',
                                    }}
                                />
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>
                <Button
                    component={RouterLink}
                    to="/menu"
                    onClick={onClose}
                    fullWidth
                    variant="contained"
                    sx={{
                        mt: 4,
                        background: 'var(--gradient-fire)',
                        color: '#000',
                        fontFamily: 'var(--font-display)',
                        py: 2,
                        borderRadius: 0,
                        fontWeight: 700,
                        textTransform: 'uppercase',
                    }}
                >
                    Order Now
                </Button>
            </Box>
        </Drawer>
    );
};
