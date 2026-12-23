import { createFileRoute } from '@tanstack/react-router';
import { Container, Box } from '@mui/material';
import { MenuManager } from '@/features/menu/components/MenuManager';

export const Route = createFileRoute('/admin/menu')({
  component: MenuAdminPage,
});

function MenuAdminPage() {
  return (
    <Box sx={{ bgcolor: '#0a0a0a', minHeight: '100vh', color: 'white', pt: 4, pb: 8 }}>
      <Container maxWidth="lg">
        <MenuManager />
      </Container>
    </Box>
  );
}
