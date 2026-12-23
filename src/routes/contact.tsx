import { createFileRoute } from '@tanstack/react-router';
import { Box, Container, Typography, TextField, Button, Stack, CircularProgress, Alert, Snackbar } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { motion } from 'framer-motion';
import { EmberGlow } from '~components/primitives/EmberGlow';
import { SEO } from '~components/SEO';
import { useState } from 'react';
import { useCreateInquiry } from '~features/inquiries/hooks/useInquiries';

export const Route = createFileRoute('/contact')({
    component: Contact,
});

const sectionVariants = {
    hidden: { opacity: 0, y: 50, filter: 'blur(10px)' },
    visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
};

function Contact() {
    const { createInquiry, isCreating } = useCreateInquiry();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        message: ''
    });
    const [showSuccess, setShowSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        try {
            await createInquiry(formData);
            setFormData({ fullName: '', email: '', message: '' });
            setShowSuccess(true);
        } catch (err) {
            setError('Failed to send message. Please try again.');
            console.error(err);
        }
    };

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
        <Box sx={{ minHeight: '100vh', pt: 8, pb: 12 }}>
            <SEO title="Contact" />
            <Container maxWidth="lg">
                <Grid container spacing={10}>
                    {/* Left Side: Info */}
                    <Grid size={{ xs: 12, md: 5 }}>
                        <motion.div
                            variants={sectionVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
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
                            variants={sectionVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <Box
                                component="form"
                                onSubmit={handleSubmit}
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

                                {error && (
                                    <Alert severity="error" sx={{ mb: 3, borderRadius: 0 }}>
                                        {error}
                                    </Alert>
                                )}

                                <TextField
                                    fullWidth
                                    label="Full Name"
                                    variant="outlined"
                                    sx={inputStyles}
                                    value={formData.fullName}
                                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                    slotProps={{ htmlInput: { maxLength: 200 } }}
                                    required
                                    disabled={isCreating}
                                />
                                <TextField
                                    fullWidth
                                    label="Email Address"
                                    variant="outlined"
                                    sx={inputStyles}
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    slotProps={{ htmlInput: { maxLength: 320 } }}
                                    required
                                    type="email"
                                    disabled={isCreating}
                                />
                                <TextField
                                    fullWidth
                                    label="What's on your mind?"
                                    variant="outlined"
                                    multiline
                                    rows={4}
                                    sx={inputStyles}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    slotProps={{ htmlInput: { maxLength: 5000 } }}
                                    required
                                    disabled={isCreating}
                                />

                                <Button
                                    fullWidth
                                    type="submit"
                                    variant="contained"
                                    disabled={isCreating}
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
                                    {isCreating ? <CircularProgress size={24} color="inherit" /> : 'SEND FIRE'}
                                </Button>
                            </Box>
                        </motion.div>
                    </Grid>
                </Grid>
            </Container>

            <Snackbar
                open={showSuccess}
                autoHideDuration={6000}
                onClose={() => setShowSuccess(false)}
            >
                <Alert onClose={() => setShowSuccess(false)} severity="success" sx={{ width: '100%', borderRadius: 0 }}>
                    Message sent successfully! We'll get back to you soon.
                </Alert>
            </Snackbar>
        </Box>
    );
}
