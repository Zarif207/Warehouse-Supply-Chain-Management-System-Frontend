"use client";

import { useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { PrefetchKind } from "next/dist/client/components/router-reducer/router-reducer-types";

// Isolated here: the only file that imports the internal PrefetchKind enum.
// After every Next upgrade, check that this import still resolves (the typecheck catches it).
function useFullPrefetch() {
  const router = useRouter();
  return useCallback(
    (href: string) => router.prefetch(href, { kind: PrefetchKind.FULL }),
    [router],
  );
}

export function usePrefetchRoute() {
  const prefetchFull = useFullPrefetch();
  const prefetched = useRef(new Set<string>());

  return useCallback(
    (href: string | null | undefined) => {
      if (!href || prefetched.current.has(href)) return;
      prefetched.current.add(href);
      prefetchFull(href);
    },
    [prefetchFull],
  );
}

export function usePrefetchOnIntent(href: string | null | undefined) {
  const prefetchRoute = usePrefetchRoute();
  const prefetch = useCallback(() => prefetchRoute(href), [href, prefetchRoute]);

  return { onMouseEnter: prefetch, onFocus: prefetch, onTouchStart: prefetch };
}

export function usePrefetchOnMount(href: string | null | undefined) {
  const prefetchFull = useFullPrefetch();

  // js-request-idle-callback: a post-save target is not urgent, so prefetch it in idle time.
  useEffect(() => {
    if (!href) return;
    if (!("requestIdleCallback" in window)) {
      prefetchFull(href);
      return;
    }
    const id = window.requestIdleCallback(() => prefetchFull(href), { timeout: 2000 });
    return () => window.cancelIdleCallback(id);
  }, [href, prefetchFull]);
}
