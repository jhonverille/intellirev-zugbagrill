import { createFileRoute } from '@tanstack/react-router';
import { Box, Container, Typography, TextField, Button, Stack } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { motion } from 'framer-motion';
import { EmberGlow } from '~components/primitives/EmberGlow';

export const Route = createFileRoute('/contact')({
    component: Contact,
});

function Contact() {
    const inputStyles = {
        '& .MuiOutlinedInput-root': {
            borderRadius: 0,
            fontFamily: 'var(--font-body)',
            color: 'var(--color-smoke-light)',
            '& fieldset': {
                borderWidth: '2px',
                borderColor: 'var(--color-smoke-dark)',
            },
            '&:hover fieldset': {
                borderColor: 'var(--color-smoke-medium)',
            },
            '&.Mui-focused fieldset': {
                borderColor: 'var(--color-ember-bright)',
                boxShadow: '0 0 10px var(--color-ember-dark)',
            },
        },
        '& .MuiInputLabel-root': {
            fontFamily: 'var(--font-body)',
            color: 'var(--color-smoke-medium)',
            '&.Mui-focused': {
                color: 'var(--color-ember-bright)',
            },
        },
        mb: 3,
    };

    return (
        <Box sx={{ minHeight: '100vh', background: 'var(--color-bg-primary)', pt: 8, pb: 12 }}>
            <Container maxWidth="lg">
                <Grid container spacing={10}>
                    {/* Left Side: Info */}
                    <Grid size={{ xs: 12, md: 5 }}>
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <EmberGlow intensity="medium">
                                <Typography
                                    variant="h1"
                                    sx={{
                                        fontFamily: 'var(--font-display)',
                                        fontSize: '80px',
                                        lineHeight: 1,
                                        textTransform: 'uppercase',
                                        color: 'var(--color-smoke-light)',
                                        mb: 4,
                                    }}
                                >
                                    GET IN <br /> TOUCH
                                </Typography>
                            </EmberGlow>

                            <Stack spacing={4}>
                                <Box>
                                    <Typography
                                        sx={{
                                            fontFamily: 'var(--font-display)',
                                            fontSize: '24px',
                                            color: 'var(--color-ember-bright)',
                                            mb: 1,
                                        }}
                                    >
                                        LOCATION
                                    </Typography>
                                    <Typography sx={{ color: 'var(--color-smoke-light)', fontSize: '18px' }}>
                                        123 Ember Street, Smoked Valley <br />
                                        Manila, Philippines
                                    </Typography>
                                </Box>

                                <Box>
                                    <Typography
                                        sx={{
                                            fontFamily: 'var(--font-display)',
                                            fontSize: '24px',
                                            color: 'var(--color-ember-bright)',
                                            mb: 1,
                                        }}
                                    >
                                        HOURS
                                    </Typography>
                                    <Typography sx={{ color: 'var(--color-smoke-light)', fontSize: '18px' }}>
                                        MON - THU: 11:00 AM - 10:00 PM <br />
                                        FRI - SUN: 11:00 AM - 12:00 AM
                                    </Typography>
                                </Box>

                                <Box>
                                    <Typography
                                        sx={{
                                            fontFamily: 'var(--font-display)',
                                            fontSize: '24px',
                                            color: 'var(--color-ember-bright)',
                                            mb: 1,
                                        }}
                                    >
                                        RESERVATIONS
                                    </Typography>
                                    <Typography sx={{ color: 'var(--color-smoke-light)', fontSize: '18px' }}>
                                        (0912) 345 6789 <br />
                                        hello@zugbagrill.com
                                    </Typography>
                                </Box>
                            </Stack>
                        </motion.div>
                    </Grid>

                    {/* Right Side: Form */}
                    <Grid size={{ xs: 12, md: 7 }}>
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <Box
                                component="form"
                                sx={{
                                    background: 'var(--color-bg-secondary)',
                                    p: 6,
                                    border: '3px solid var(--color-smoke-dark)',
                                    position: 'relative',
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontFamily: 'var(--font-display)',
                                        fontSize: '32px',
                                        color: 'var(--color-smoke-light)',
                                        mb: 4,
                                        letterSpacing: '0.1em',
                                    }}
                                >
                                    SEND A MESSAGE
                                </Typography>

                                <TextField fullWidth label="Full Name" variant="outlined" sx={inputStyles} />
                                <TextField fullWidth label="Email Address" variant="outlined" sx={inputStyles} />
                                <TextField
                                    fullWidth
                                    label="What's on your mind?"
                                    variant="outlined"
                                    multiline
                                    rows={4}
                                    sx={inputStyles}
                                />

                                <Button
                                    fullWidth
                                    variant="contained"
                                    sx={{
                                        background: 'var(--gradient-fire)',
                                        color: '#000',
                                        fontFamily: 'var(--font-display)',
                                        fontSize: '24px',
                                        fontWeight: 700,
                                        py: 2,
                                        borderRadius: 0,
                                        boxShadow: 'var(--shadow-ember)',
                                        '&:hover': {
                                            background: 'var(--gradient-fire)',
                                            transform: 'translateY(-2px)',
                                            boxShadow: 'var(--shadow-ember-strong)',
                                        },
                                    }}
                                >
                                    SEND FIRE
                                </Button>
                            </Box>
                        </motion.div>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}
