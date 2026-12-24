"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { changePlan, getSubscription } from "./subscription.service";

function useSubscriptionKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

// Only the owner reads the plan, so other roles never call it.
export function useSubscription(enabled = true) {
  const keys = useSubscriptionKeys();
  return useQuery({
    queryKey: keys.custom("subscription"),
    queryFn: ({ signal }) => getSubscription(signal),
    enabled,
  });
}

export function useChangePlan() {
  const queryClient = useQueryClient();
  const keys = useSubscriptionKeys();
  return useMutation({
    mutationFn: (planId: string) => changePlan(planId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: keys.custom("subscription") }),
  });
}
