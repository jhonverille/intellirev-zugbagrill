import { createFileRoute } from '@tanstack/react-router';
import { Box, Container, Typography } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { motion } from 'framer-motion';
import { EmberGlow } from '~components/primitives/EmberGlow';
import { CharredEdge } from '~components/primitives/CharredEdge';
import { BrutalistGrid } from '~components/primitives/BrutalistGrid';

export const Route = createFileRoute('/about')({
    component: About,
});

import { SEO } from '~components/SEO';

function About() {
    return (
        <Box sx={{
            color: 'var(--color-smoke-light)',
            minHeight: '100vh',
            pt: 8,
            pb: 12,
        }}>
            <SEO title="About Us" />
            <Container maxWidth="lg">
                {/* Hero / Title Section */}
                <Box sx={{ mb: 12, textAlign: 'left' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
                        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        <Typography
                            sx={{
                                fontFamily: 'var(--font-display)',
                                fontSize: '24px',
                                color: 'var(--color-ember-bright)',
                                letterSpacing: '0.2em',
                                mb: 1,
                            }}
                        >
                            OUR STORY
                        </Typography>
                        <EmberGlow intensity="strong">
                            <Typography
                                variant="h1"
                                sx={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: { xs: '64px', md: '120px' },
                                    lineHeight: 0.9,
                                    textTransform: 'uppercase',
                                    color: 'var(--color-smoke-light)',
                                    mb: 4,
                                }}
                            >
                                BORN FROM <br /> THE EMBER
                            </Typography>
                        </EmberGlow>
                    </motion.div>
                </Box>

                {/* Philosophy Section - Asymmetric Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                    <BrutalistGrid variant="asymmetric-60-40" container spacing={8} sx={{ mb: 16 }}>
                        <Grid size={{ xs: 12, md: 7 }}>
                            <Typography
                                sx={{
                                    fontFamily: 'var(--font-body)',
                                    fontSize: '20px',
                                    lineHeight: 1.8,
                                    color: 'var(--color-smoke-light)',
                                    mb: 4,
                                }}
                            >
                                At Zugba Grill, we believe that the best flavor comes from the most primitive source: open fire. Our journey started with a simple obsession for the perfect char—that delicate balance between smoke and sear that transforms premium ingredients into something unforgettable.
                            </Typography>
                            <Typography
                                sx={{
                                    fontFamily: 'var(--font-body)',
                                    fontSize: '18px',
                                    lineHeight: 1.8,
                                    color: 'var(--color-smoke-medium)',
                                }}
                            >
                                We don't just grill; we craft experiences. Every cut of meat is hand-selected and marinated for 24 hours in our secret spice blend before meeting the high-heat embers of our custom-built pit. It's a slow process for a fast-paced world, and we wouldn't have it any other way.
                            </Typography>
                        </Grid>
                        <Grid size={{ xs: 12, md: 5 }}>
                            <CharredEdge
                                src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80"
                                alt="Grill Master at work"
                                intensity="strong"
                                sx={{ width: '100%', aspectRatio: '4/3', transform: 'rotate(2deg)' }}
                            />
                        </Grid>
                    </BrutalistGrid>
                </motion.div>

                {/* Culinary Team Section */}
                <Box sx={{ mb: 16 }}>
                    <Typography
                        variant="h2"
                        sx={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '48px',
                            textTransform: 'uppercase',
                            color: 'var(--color-smoke-light)',
                            mb: 8,
                            textAlign: 'center',
                            letterSpacing: '0.1em',
                        }}
                    >
                        The Grill Masters
                    </Typography>
                    <Grid container spacing={4}>
                        {[
                            { name: 'Marcus Chen', role: 'Head Pitmaster', img: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=600&h=600&fit=crop&q=80' },
                            { name: 'Sarah Miller', role: 'Executive Chef', img: 'https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?w=600&h=600&fit=crop&q=80' },
                            { name: 'Devon Wright', role: 'Spice Specialist', img: 'https://images.unsplash.com/photo-1622021142947-da7dedc7c39a?w=600&h=600&fit=crop&q=80' }
                        ].map((chef, i) => (
                            <Grid size={{ xs: 12, md: 4 }} key={chef.name}>
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9, y: 40 }}
                                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{
                                        duration: 0.8,
                                        delay: i * 0.1,
                                        ease: [0.16, 1, 0.3, 1]
                                    }}
                                >
                                    <Box sx={{ textAlign: 'center' }}>
                                        <CharredEdge
                                            src={chef.img}
                                            alt={chef.name}
                                            intensity="medium"
                                            sx={{ width: '100%', aspectRatio: '1/1', mb: 3 }}
                                        />
                                        <Typography
                                            sx={{
                                                fontFamily: 'var(--font-display)',
                                                fontSize: '28px',
                                                color: 'var(--color-smoke-light)',
                                                mb: 0.5,
                                            }}
                                        >
                                            {chef.name}
                                        </Typography>
                                        <Typography
                                            sx={{
                                                fontFamily: 'var(--font-body)',
                                                fontSize: '14px',
                                                color: 'var(--color-ember-bright)',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.1em',
                                            }}
                                        >
                                            {chef.role}
                                        </Typography>
                                    </Box>
                                </motion.div>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            </Container>
        </Box>
    );
}
