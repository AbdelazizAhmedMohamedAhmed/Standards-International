import { createIsomorphicFn } from "@tanstack/react-start";
import { getResponseNonce } from "./lib/response-security.server";
import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

const requestNonce = createIsomorphicFn()
  .server(() => getResponseNonce())
  .client(() => undefined);

export const getRouter = () => {
  const queryClient = new QueryClient();

  const nonce = requestNonce();
  const router = createRouter({
    routeTree,
    ...(nonce ? { ssr: { nonce } } : {}),
    context: { queryClient },
    scrollRestoration: true,
    defaultViewTransition:
      typeof window !== "undefined" &&
      !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
