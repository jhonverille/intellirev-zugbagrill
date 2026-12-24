import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import type { User } from 'firebase/auth';
import { Box } from '@mui/material';
import { Helmet } from 'react-helmet-async';

export const Route = createFileRoute('/admin')({
  beforeLoad: async ({ location }) => {
    // Loaded here because this check is part of the code every visitor downloads.
    const [{ onAuthStateChanged }, { auth }] = await Promise.all([
      import('firebase/auth'),
      import('@/lib/auth'),
    ]);

    // Wait for auth to initialize
    const user = await new Promise<User | null>((resolve) => {
      const unsubscribe = onAuthStateChanged(auth, (user) => {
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
