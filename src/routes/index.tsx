import { createFileRoute } from '@tanstack/react-router';
import { Box, Typography, Container } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { motion } from 'framer-motion';

export const Route = createFileRoute('/')({
    component: Index,
});

function Index() {
    return (
        <Box sx={{ bgcolor: '#121212', color: 'white', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
            <Container maxWidth="lg">
                <Grid container spacing={4} alignItems="center">
                    <Grid size={{ xs: 12, md: 6 }}>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <Typography variant="h2" component="h1" fontWeight="900" sx={{ mb: 2, textTransform: 'uppercase', letterSpacing: '-1px' }}>
                                Authentic Flavors, <br />
                                <Box component="span" sx={{ color: '#FF4500' }}>Unforgettable Experience!</Box>
                            </Typography>
                            <Typography variant="body1" sx={{ opacity: 0.8, fontSize: '1.2rem', mb: 4, maxWidth: '500px' }}>
                                Freshly prepared, mouthwatering dishes made with love. Explore our menu and taste the difference!
                            </Typography>
                        </motion.div>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <Box
                                component="img"
                                src="https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Delicious Burger"
                                sx={{ width: '100%', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}
                            />
                        </motion.div>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}
