"use client";

import { useRouter } from "next/navigation";
import { usePrefetchRoute } from "@/components/navigation/usePrefetchOnIntent";
import { useStartPicking } from "../services/picking.service.hooks";
import type { TPickTask } from "../picking.types";

// Opening a confirmed order starts it, so the others see that somebody is on it.
export function useOpenPick(companySlug: string) {
  const router = useRouter();
  const prefetch = usePrefetchRoute();
  const start = useStartPicking();
  const hrefOf = (task: TPickTask) => `/workspace/${companySlug}/picking/${task.id}`;

  return {
    startingId: start.isPending ? start.variables : null,
    intent: (task: TPickTask) => ({
      onMouseEnter: () => prefetch(hrefOf(task)),
      onFocus: () => prefetch(hrefOf(task)),
      onTouchStart: () => prefetch(hrefOf(task)),
    }),
    open: (task: TPickTask) => {
      if (task.status !== "CONFIRMED") {
        router.push(hrefOf(task));
        return;
      }
      start.mutate(task.id, { onSuccess: () => router.push(hrefOf(task)) });
    },
  };
}
