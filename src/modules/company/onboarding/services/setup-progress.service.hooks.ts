"use client";

import { useQueries } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { getSetupStep, setupSteps, type TSetupStep } from "./setup-progress.service";

// Which setup steps are done. Only the owner has this list. The checklist page asks again each time
// it opens (`isFresh`), so a step done elsewhere is ticked; the menu reuses the cached answer.
export function useSetupProgress(options: { isFresh?: boolean } = {}) {
  const { activeCompany, role } = useWorkspaceSession();
  const keys = createApiKeys({ companyId: activeCompany.id, role });
  const isOwner = role === "owner";

  return useQueries({
    queries: setupSteps.map((step) => ({
      queryKey: keys.custom("setup", step),
      queryFn: ({ signal }: { signal: AbortSignal }) => getSetupStep(step, signal),
      enabled: isOwner,
      staleTime: 60_000,
      refetchOnMount: options.isFresh ? ("always" as const) : true,
    })),
    combine: (results) => {
      const done = Object.fromEntries(
        setupSteps.map((step, index) => [step, results[index].data === true]),
      ) as Record<TSetupStep, boolean>;
      // A count that failed leaves its row without a tick; the page is not held back by it.
      const isLoading = isOwner && results.some((result) => result.isPending && !result.isError);
      const doneCount = setupSteps.filter((step) => done[step]).length;
      return {
        done,
        doneCount,
        total: setupSteps.length,
        isLoading,
        isFinished: isOwner && !isLoading && doneCount === setupSteps.length,
      };
    },
  });
}
