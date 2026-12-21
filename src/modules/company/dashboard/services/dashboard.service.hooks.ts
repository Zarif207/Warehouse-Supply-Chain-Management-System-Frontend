"use client";

import { useQuery } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { getDashboard, getSalesDashboard } from "./dashboard.service";

function useDashboardKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useDashboard(role: "owner" | "manager") {
  const keys = useDashboardKeys();
  return useQuery({
    queryKey: keys.custom("dashboard"),
    queryFn: ({ signal }) => getDashboard(role, signal),
  });
}

export function useSalesDashboard() {
  const keys = useDashboardKeys();
  return useQuery({
    queryKey: keys.custom("dashboard", "sales"),
    queryFn: ({ signal }) => getSalesDashboard(signal),
  });
}
