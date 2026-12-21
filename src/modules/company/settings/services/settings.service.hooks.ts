"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import {
  getCompanySettings,
  updateCompanySettings,
  type TCompanySettingsChange,
} from "./settings.service";

function useSettingsKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useCompanySettings(enabled = true) {
  const keys = useSettingsKeys();
  return useQuery({
    queryKey: keys.custom("company-settings"),
    queryFn: ({ signal }) => getCompanySettings(signal),
    enabled,
  });
}

export function useUpdateCompanySettings() {
  const queryClient = useQueryClient();
  const keys = useSettingsKeys();
  return useMutation({
    mutationFn: (change: TCompanySettingsChange) => updateCompanySettings(change),
    // The expiry window decides which batches are "expiring soon" in inventory and the dashboard.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: keys.root }),
  });
}
