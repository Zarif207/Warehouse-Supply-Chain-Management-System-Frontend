"use client";

import { useQuery } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { getReports } from "./reports.service";

export function useReports(enabled: boolean) {
  const { activeCompany, role } = useWorkspaceSession();
  const keys = createApiKeys({ companyId: activeCompany.id, role });
  return useQuery({
    queryKey: keys.custom("reports"),
    queryFn: ({ signal }) => getReports(signal),
    enabled,
  });
}
