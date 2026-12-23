import { createFileRoute, Link as RouterLink } from '@tanstack/react-router';
import { Box, Typography, Container, Button } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { motion } from 'framer-motion';
import { CharredEdge } from '~components/primitives/CharredEdge';
import { EmberGlow } from '~components/primitives/EmberGlow';
import { SEO } from '~components/SEO';
import { PopularDishes } from '~features/home/components/PopularDishes';
import { VisitUs } from '~features/home/components/VisitUs';

export const Route = createFileRoute('/')({
    component: Index,
});

function Index() {
    return (
        <Box sx={{
            color: 'var(--color-smoke-light)',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden',
        }}>
            <SEO title="Home" />
            <Container maxWidth="lg" sx={{ py: 8 }}>
                <Grid container spacing={6} alignItems="center">
                    {/* Left: Text Content (60%) */}
                    <Grid size={{ xs: 12, md: 7 }}>
                        <motion.div
                            initial={{ opacity: 0, x: -100, filter: 'blur(10px)' }}
                            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <Typography
                                variant="h1"
                                sx={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: { xs: 'var(--text-5xl)', md: 'var(--text-6xl)' },
                                    fontWeight: 400,
                                    textTransform: 'uppercase',
                                    letterSpacing: 'var(--tracking-wide)',
                                    lineHeight: 'var(--leading-tight)',
                                    mb: 3,
                                }}
                            >
                                Authentic Flavors,{' '}
                                <EmberGlow intensity="strong" animated>
                                    <Box component="span" sx={{ color: 'var(--color-ember-bright)', display: 'block' }}>
                                        Unforgettable Experience!
                                    </Box>
                                </EmberGlow>
                            </Typography>

                            <Typography
                                variant="body1"
                                sx={{
                                    fontFamily: 'var(--font-body)',
                                    fontSize: 'var(--text-lg)',
                                    color: 'var(--color-smoke-medium)',
                                    lineHeight: 'var(--leading-relaxed)',
                                    mb: 5,
                                    maxWidth: '500px',
                                }}
                            >
                                Freshly prepared, mouthwatering dishes made with love.
                                Explore our menu and taste the difference!
                            </Typography>

                            <Button
                                component={RouterLink}
                                to="/menu"
                                variant="contained"
                                sx={{
                                    background: 'var(--gradient-fire)',
                                    color: '#000',
                                    fontFamily: 'var(--font-display)',
                                    fontSize: 'var(--text-xl)',
                                    fontWeight: 700,
                                    textTransform: 'uppercase',
                                    letterSpacing: 'var(--tracking-wide)',
                                    px: 6,
                                    py: 2,
                                    borderRadius: 0, // Brutalist: no rounded corners
                                    boxShadow: 'var(--shadow-ember-strong)',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        background: 'var(--gradient-fire)',
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0 0 60px rgba(255, 69, 0, 0.7)',
                                    },
                                }}
                            >
                                Order Now
                            </Button>
                        </motion.div>
                    </Grid>

                    {/* Right: Charred-Edge Food Image (40%) */}
                    <Grid size={{ xs: 12, md: 5 }}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, rotate: -10, filter: 'brightness(0)' }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0, filter: 'brightness(1)' }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                        >
                            <CharredEdge
                                src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=1000&q=75"
                                alt="Signature Zugba Grill Burger"
                                intensity="strong"
                                sx={{
                                    width: '100%',
                                    aspectRatio: '1/1',
                                    transform: 'rotate(-2deg)', // Brutalist asymmetry
                                }}
                            />
                        </motion.div>
                    </Grid>
                </Grid>
            </Container>

            <PopularDishes />
            <VisitUs />
        </Box>
    );
}
