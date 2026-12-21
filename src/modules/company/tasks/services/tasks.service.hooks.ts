"use client";

import { useQuery } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { getTasks } from "./tasks.service";

export function useTasks() {
  const { activeCompany, role } = useWorkspaceSession();
  const keys = createApiKeys({ companyId: activeCompany.id, role });
  return useQuery({
    queryKey: keys.custom("tasks"),
    queryFn: ({ signal }) => getTasks(signal),
  });
}
