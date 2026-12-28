"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { getAlerts } from "./alerts.service";

export function useAlerts(enabled = true) {
  const { activeCompany, role } = useWorkspaceSession();
  const keys = createApiKeys({ companyId: activeCompany.id, role });
  return useInfiniteQuery({
    queryKey: keys.list("alerts", {}),
    queryFn: ({ pageParam, signal }) => getAlerts(pageParam, signal),
    initialPageParam: 1,
    enabled,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
  });
}
