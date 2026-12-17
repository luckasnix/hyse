import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";

import { DefaultError } from "#/components/default-error.tsx";
import { SplashPage } from "#/pages/splash-page.tsx";

import { routeTree } from "./routeTree.gen.ts";

export const getRouter = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { staleTime: 60_000, retry: false },
    },
  });

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: DefaultError,
    defaultPendingComponent: SplashPage,
    defaultPendingMs: 0,
    defaultPendingMinMs: 0,
  });

  setupRouterSsrQueryIntegration({ router, queryClient });
  return router;
};
