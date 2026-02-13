import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 1,
            staleTime: 5 * 60 * 1000, // 5 minutes
            // Suspense mode requires we don't handle loading states manually
            // but let the boundary handle it.
            // TanStack Query v5 uses useSuspenseQuery for this behavior by default.
        },
    },
});
