import { Box, Button, Container, Typography } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { Link as RouterLink } from '@tanstack/react-router';
import { useSettings } from '~features/settings/hooks/useSettings';

export const VisitUs = () => {
    const { settings } = useSettings();
    const details = [
        { title: 'Opening hours', lines: settings?.openingHours },
        { title: 'Location', lines: settings?.address },
    ].filter(({ lines }) => lines);

    if (details.length === 0) return null;

    return (
        <Box
            component="section"
            sx={{ width: '100%', bgcolor: 'var(--color-bg-secondary)', borderTop: '3px solid var(--color-ember-bright)' }}
        >
            <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
                <Typography variant="h2" sx={{ fontFamily: 'var(--font-display)', fontSize: { xs: '40px', md: '56px' }, mb: 4 }}>
                    Visit us
                </Typography>

                <Grid container spacing={4}>
                    {details.map(({ title, lines }) => (
                        <Grid size={{ xs: 12, sm: 6 }} key={title}>
                            <Typography variant="h3" sx={{ fontFamily: 'var(--font-display)', fontSize: '28px', color: 'var(--color-ember-bright)', mb: 1 }}>
                                {title}
                            </Typography>
                            <Typography sx={{ fontFamily: 'var(--font-body)', fontSize: '18px', whiteSpace: 'pre-line' }}>
                                {lines}
                            </Typography>
                        </Grid>
                    ))}
                </Grid>

                <Button
                    component={RouterLink}
                    to="/contact"
                    variant="outlined"
                    sx={{ mt: 5, px: 4, py: 1.5, color: 'white', borderColor: 'var(--color-ember-bright)', borderRadius: 0 }}
                >
                    Send us a message
                </Button>
            </Container>
        </Box>
    );
};
