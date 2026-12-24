"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TReceiptValues } from "../receiving.types";
import { createReceipt, getArrivals } from "./receiving.service";

function useReceivingKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useArrivals() {
  const keys = useReceivingKeys();
  return useQuery({
    queryKey: keys.list("receiving"),
    queryFn: ({ signal }) => getArrivals(signal),
  });
}

export function useCreateReceipt(purchaseOrderId: string) {
  const queryClient = useQueryClient();
  const keys = useReceivingKeys();
  return useMutation({
    mutationFn: (input: { values: TReceiptValues; idempotencyKey: string }) =>
      createReceipt(purchaseOrderId, input.values, input.idempotencyKey),
    // A receipt changes the order, the dock stock and what the supplier is owed, so everything of
    // this company reloads. After a 409 the reload also shows what the other user booked.
    onSettled: () => queryClient.invalidateQueries({ queryKey: keys.root }),
  });
}
