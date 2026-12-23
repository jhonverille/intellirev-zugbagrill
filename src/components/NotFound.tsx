import { Box, Button, Container, Typography } from '@mui/material';
import { Link as RouterLink } from '@tanstack/react-router';
import { SEO } from './SEO';

export const NotFound = () => (
    <Container maxWidth="md" sx={{ py: { xs: 10, md: 16 }, textAlign: 'center' }}>
        <SEO title="Page not found" />
        <Typography
            variant="h1"
            sx={{ fontFamily: 'var(--font-display)', fontSize: { xs: '48px', md: '80px' }, color: 'var(--color-ember-bright)', mb: 2 }}
        >
            UP IN SMOKE
        </Typography>
        <Typography sx={{ fontFamily: 'var(--font-body)', fontSize: '18px', color: 'var(--color-smoke-light)', mb: 5 }}>
            We couldn't find that page. It may have moved, or the link may be wrong.
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 2 }}>
            <Button component={RouterLink} to="/menu" variant="contained" sx={{ bgcolor: 'var(--color-ember-bright)', borderRadius: 0 }}>
                See the menu
            </Button>
            <Button component={RouterLink} to="/" variant="outlined" sx={{ color: 'white', borderColor: 'var(--color-ember-bright)', borderRadius: 0 }}>
                Go to the home page
            </Button>
        </Box>
    </Container>
);
