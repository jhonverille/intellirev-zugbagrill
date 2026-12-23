import { createRootRoute } from '@tanstack/react-router';
// import { TanStackRouterDevtools } from '@tanstack/router-devtools'; // Optional for dev
import { MainLayout } from '~components/MainLayout.tsx';
import { NotFound } from '~components/NotFound';

export const Route = createRootRoute({
    notFoundComponent: NotFound,
    component: () => (
        <>
            <MainLayout />
            {/* <TanStackRouterDevtools /> */}
        </>
    ),
});
