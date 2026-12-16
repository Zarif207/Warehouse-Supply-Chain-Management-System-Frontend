"use client";

import { useRouter } from "next/navigation";
import { useCallback, useRef } from "react";

// Full prefetch when the user shows intent, once per href while mounted.
// Pass null for a page whose server-rendered HTML contains tenant records.
export function usePrefetchOnIntent(href: string | null | undefined) {
  const router = useRouter();
  const prefetchedHref = useRef<string | null>(null);

  const prefetch = useCallback(() => {
    if (!href || prefetchedHref.current === href) return;
    prefetchedHref.current = href;
    router.prefetch(href, { kind: "full" });
  }, [href, router]);

  return { onMouseEnter: prefetch, onFocus: prefetch, onTouchStart: prefetch };
}
