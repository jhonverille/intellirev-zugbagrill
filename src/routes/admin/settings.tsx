import { createFileRoute, Link } from '@tanstack/react-router';
import { Container, Box } from '@mui/material';
import { SettingsManager } from '@/features/settings/components/SettingsManager';

export const Route = createFileRoute('/admin/settings')({
  component: SettingsAdminPage,
});

function SettingsAdminPage() {
  return (
    <Box sx={{ bgcolor: '#0a0a0a', minHeight: '100vh', color: 'white', pt: 4, pb: 8 }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 2, '& a': { color: '#aaa' } }}>
          <Link to="/admin">← Dashboard</Link>
        </Box>
        <SettingsManager />
      </Container>
    </Box>
  );
}
