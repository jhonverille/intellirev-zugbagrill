import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Box } from '@mui/material';
import { Helmet } from 'react-helmet-async';

export const Route = createFileRoute('/admin')({
  beforeLoad: async ({ location }) => {
    // Wait for auth to initialize
    const user = await new Promise((resolve) => {
      const unsubscribe = onAuthStateChanged(auth, (user: any) => {
        unsubscribe();
        resolve(user);
      });
    });

    if (!user && location.pathname !== '/admin/login') {
      throw redirect({
        to: '/admin/login',
      });
    }
  },
  component: AdminLayout,
});

function AdminLayout() {
  return (
    <Box className="admin-root" sx={{ bgcolor: '#0a0a0a', minHeight: '100vh' }}>
      <Helmet>
        <title>Admin | Zugba Grill</title>
      </Helmet>
      <Outlet />
    </Box>
  );
}
