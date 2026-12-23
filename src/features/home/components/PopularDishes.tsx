import { Box, Button, CircularProgress, Container, Typography } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { Link as RouterLink } from '@tanstack/react-router';
import { MenuItem } from '~features/menu/components/MenuItem';
import { useMenu } from '~features/menu/hooks/useMenu';

const MAX_DISHES = 3;

export const PopularDishes = () => {
    const { menuItems, isLoading } = useMenu();
    const dishes = menuItems.filter((item) => item.isPopular && item.isAvailable !== false).slice(0, MAX_DISHES);

    if (!isLoading && dishes.length === 0) return null;

    return (
        <Container component="section" maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
            <Typography variant="h2" sx={{ fontFamily: 'var(--font-display)', fontSize: { xs: '40px', md: '56px' }, mb: 4 }}>
                Popular dishes
            </Typography>

            {isLoading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 440 }}>
                    <CircularProgress sx={{ color: 'var(--color-ember-bright)' }} />
                </Box>
            ) : (
                <Grid container spacing={4}>
                    {dishes.map((item, index) => (
                        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.id}>
                            <MenuItem item={item} index={index} />
                        </Grid>
                    ))}
                </Grid>
            )}

            <Button
                component={RouterLink}
                to="/menu"
                variant="outlined"
                sx={{ mt: 5, px: 4, py: 1.5, color: 'white', borderColor: 'var(--color-ember-bright)', borderRadius: 0 }}
            >
                See the full menu
            </Button>
        </Container>
    );
};
