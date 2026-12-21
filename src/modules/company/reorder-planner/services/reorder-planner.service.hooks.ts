"use client";

import { useQuery } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import type { TReorderSuggestion } from "@/modules/company/purchase-orders/purchase-orders.types";
import { getReorderSuggestions } from "@/modules/company/purchase-orders/services/purchase-orders.service";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";

// The planner counts and sorts the whole list, so one query reads every page.
export function useAllReorderSuggestions() {
  const { activeCompany, role } = useWorkspaceSession();
  const keys = createApiKeys({ companyId: activeCompany.id, role });
  return useQuery({
    queryKey: keys.list("reorder-suggestions", { all: true }),
    queryFn: async ({ signal }) => {
      const rows: TReorderSuggestion[] = [];
      let page = 1;
      let totalPages = 1;
      do {
        const result = await getReorderSuggestions(page, signal);
        rows.push(...result.data);
        totalPages = result.meta?.totalPages ?? 1;
        page += 1;
      } while (page <= totalPages);
      return rows;
    },
  });
}
