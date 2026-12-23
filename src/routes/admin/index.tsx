import { createFileRoute, useNavigate, Link as RouterLink } from '@tanstack/react-router';
import { Box, Typography, Button, Container, Paper, IconButton } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import MailIcon from '@mui/icons-material/Mail';
import ImageIcon from '@mui/icons-material/Image';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';

export const Route = createFileRoute('/admin/')({
    component: AdminDashboard,
});

function AdminDashboard() {
    const navigate = useNavigate();

    const handleLogout = async () => {
        await signOut(auth);
        navigate({ to: '/admin/login' });
    };

    const menuActions = [
        { title: 'Manage Menu', icon: <RestaurantMenuIcon sx={{ fontSize: 40 }} />, path: '/admin/menu', description: 'Edit dishes, prices, and descriptions.' },
        { title: 'Inquiries', icon: <MailIcon sx={{ fontSize: 40 }} />, path: '/admin/inquiries', description: 'Read and track messages from the contact form.' },
        { title: 'Image Gallery', icon: <ImageIcon sx={{ fontSize: 40 }} />, path: '/admin/images', description: 'Update website images and food photos.' },
        { title: 'Site Settings', icon: <SettingsIcon sx={{ fontSize: 40 }} />, path: '/admin/settings', description: 'Update address, hours, and contact info.' },
    ];

    return (
        <Box sx={{ bgcolor: '#0a0a0a', minHeight: '100vh', color: 'white', pt: 4, pb: 8 }}>
            <Container maxWidth="lg">
                {/* Header */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 6, borderBottom: '2px solid var(--color-ember-bright)', pb: 2 }}>
                    <Typography variant="h3" sx={{ fontFamily: 'var(--font-heading)', color: 'var(--color-ember-bright)', letterSpacing: '2px' }}>
                        DASHBOARD
                    </Typography>
                    <IconButton onClick={handleLogout} sx={{ color: 'var(--color-smoke-light)', '&:hover': { color: 'var(--color-ember-bright)' } }}>
                        <LogoutIcon />
                    </IconButton>
                </Box>

                {/* Welcome Grid */}
                <Grid container spacing={4} sx={{ width: '100%' }}>
                    {menuActions.map((action) => (
                        <Grid key={action.title} size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}>
                            <Paper
                                elevation={0}
                                sx={{
                                    p: 4,
                                    bgcolor: '#151515',
                                    border: '1px solid #333',
                                    borderRadius: 0,
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    textAlign: 'center',
                                    transition: 'all 0.3s ease',
                                    cursor: 'pointer',
                                    '&:hover': {
                                        borderColor: 'var(--color-ember-bright)',
                                        bgcolor: '#1a1a1a',
                                        transform: 'translateY(-5px)',
                                        boxShadow: '0 10px 30px rgba(255, 69, 0, 0.1)'
                                    }
                                }}
                            >
                                <Box sx={{ color: 'var(--color-ember-bright)', mb: 2 }}>
                                    {action.icon}
                                </Box>
                                <Typography variant="h5" sx={{ mb: 2, fontFamily: 'var(--font-heading)' }}>
                                    {action.title}
                                </Typography>
                                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)', mb: 3 }}>
                                    {action.description}
                                </Typography>
                                <Button
                                    component={RouterLink as any}
                                    to={action.path}
                                    variant="outlined"
                                    sx={{
                                        mt: 'auto',
                                        borderColor: 'var(--color-ember-bright)',
                                        color: 'white',
                                        '&:hover': { bgcolor: 'rgba(255, 69, 0, 0.1)', borderColor: 'var(--color-ember-bright)' },
                                        borderRadius: 0
                                    }}
                                >
                                    Manage
                                </Button>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
}
