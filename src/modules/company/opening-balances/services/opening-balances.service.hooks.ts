"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { toOpeningRequest } from "../opening-balances-form";
import type { TOpeningDrafts } from "../opening-balances.types";
import { getOpeningData, saveOpening } from "./opening-balances.service";

// Stock, prices and dues change, so every screen that shows them reads again.
const CHANGED_RESOURCES = [
  "products",
  "inventory",
  "shops",
  "suppliers",
  "dashboard",
  "warehouses",
  "shelves",
  "batches",
  "stock-movements",
  "reports",
  "alerts",
] as const;

function useOpeningKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

// Not for staff: they have no access to this screen, so nothing is read for them.
export function useOpeningData(enabled: boolean) {
  const { role, membership } = useWorkspaceSession();
  const keys = useOpeningKeys();
  return useQuery({
    queryKey: keys.custom("opening-balances", "form-data"),
    queryFn: ({ signal }) =>
      getOpeningData(role === "owner" ? null : membership.warehouses, signal),
    enabled,
  });
}

export function useSaveOpening() {
  const queryClient = useQueryClient();
  const keys = useOpeningKeys();
  return useMutation({
    mutationFn: (drafts: TOpeningDrafts) => saveOpening(toOpeningRequest(drafts)),
    onSuccess: () => {
      for (const resource of CHANGED_RESOURCES) {
        queryClient.invalidateQueries({ queryKey: [...keys.root, resource] });
      }
    },
    // The confirm dialog shows the message itself.
    meta: { showsErrorInPlace: true },
  });
}
