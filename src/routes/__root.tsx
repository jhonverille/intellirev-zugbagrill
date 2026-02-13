import { createRootRoute } from '@tanstack/react-router';
// import { TanStackRouterDevtools } from '@tanstack/router-devtools'; // Optional for dev
import { MainLayout } from '~components/MainLayout.tsx';

export const Route = createRootRoute({
    component: () => (
        <>
            <MainLayout />
            {/* <TanStackRouterDevtools /> */}
        </>
    ),
});
