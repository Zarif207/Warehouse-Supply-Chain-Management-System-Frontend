"use client";

import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
  useQueryClient,
  type QueryClient as TQueryClient,
} from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { sessionKey } from "@/configs/api_keys";
import { isApiError } from "@/lib/apiError";

const MAX_READ_RETRIES = 2;

function goToLogin(client: TQueryClient) {
  client.clear();
  const login = new URL("/login", window.location.origin);
  login.searchParams.set("next", window.location.pathname + window.location.search);
  window.location.assign(login.href);
}

function makeQueryClient() {
  // 401 (read or write) -> clear the cache and go to login, unless the query opted out.
  // 409 on a write -> show the backend message and refetch the record. A read never refetches on 409:
  // the refetch would fail the same way and loop. A refused write (403) is toasted; 404 and 422 are
  // shown by the screen or form.
  const handleError = (
    error: unknown,
    options: { isMutation: boolean; meta?: Record<string, unknown> },
  ) => {
    if (!isApiError(error)) return;
    if (error.kind === "unauthenticated" && !options.meta?.skipAuthRedirect) goToLogin(client);
    if (!options.isMutation) return;
    // A screen that shows the message beside its button sets `meta: { showsErrorInPlace: true }`.
    const isToasted = error.kind === "conflict" || error.kind === "forbidden";
    if (isToasted && !options.meta?.showsErrorInPlace) toast.error(error.message);
    if (error.kind === "conflict") void client.invalidateQueries();
  };

  const client: TQueryClient = new QueryClient({
    queryCache: new QueryCache({
      onError: (error, query) => handleError(error, { isMutation: false, meta: query.meta }),
    }),
    mutationCache: new MutationCache({
      onError: (error, _variables, _context, mutation) =>
        handleError(error, { isMutation: true, meta: mutation.meta }),
    }),
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        // Only reads retry, a bounded number of times, and only when a retry can help. A 429 waits
        // for Retry-After. Mutations never retry automatically.
        retry: (count, error) => {
          if (count >= MAX_READ_RETRIES) return false;
          if (!isApiError(error)) return true;
          return (
            error.kind === "rate-limited" || error.kind === "server" || error.kind === "network"
          );
        },
        retryDelay: (attempt, error) =>
          (isApiError(error) && error.retryAfterMs) || Math.min(1000 * 2 ** attempt, 8000),
      },
      mutations: { retry: false },
    },
  });
  return client;
}

// Clears the cache when the active company changes. It reads the route, so it sits in its own
// Suspense boundary and never holds back the page.
// TEMPORARY: until login exists the company is read from the workspace route; replace it with the
// company id from the session (integrate-session-and-company). The slug is only a change signal
// here, never proof of membership.
function TenantCacheGuard() {
  const queryClient = useQueryClient();
  const { companySlug } = useParams<{ companySlug?: string }>();
  const previous = useRef(companySlug);

  useEffect(() => {
    if (previous.current !== companySlug) {
      // Keep the session: it is the same user, only the company changed.
      queryClient.removeQueries({ predicate: (query) => query.queryKey[0] !== sessionKey[0] });
      previous.current = companySlug;
    }
  }, [companySlug, queryClient]);

  return null;
}

type TQueryProviderProps = {
  children: ReactNode;
};

// One cache per browser tab. A logout must call `queryClient.clear()` too (the 401 handler above
// already does).
export function QueryProvider(props: TQueryProviderProps) {
  const { children } = props;
  const [queryClient] = useState(makeQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      <Suspense fallback={null}>
        <TenantCacheGuard />
      </Suspense>
      {children}
    </QueryClientProvider>
  );
}
