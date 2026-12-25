"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TReceiptValues } from "../receiving.types";
import { createReceipt, getArrivals } from "./receiving.service";

function useReceivingKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useArrivals(search = "") {
  const keys = useReceivingKeys();
  return useQuery({
    queryKey: keys.list("receiving", search ? { search } : undefined),
    queryFn: ({ signal }) => getArrivals(search, signal),
    placeholderData: keepPreviousData,
  });
}

type TCreateReceiptInput = {
  purchaseOrderId: string;
  values: TReceiptValues;
  idempotencyKey: string;
};

export function useCreateReceipt() {
  const queryClient = useQueryClient();
  const keys = useReceivingKeys();
  return useMutation({
    mutationFn: (input: TCreateReceiptInput) =>
      createReceipt(input.purchaseOrderId, input.values, input.idempotencyKey),
    // The message stands above the button, and what was counted stays.
    meta: { showsErrorInPlace: true },
    // A receipt changes the order, the dock stock and what the supplier is owed, so everything of
    // this company reloads. The receipt page does not wait for it.
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: keys.root });
    },
  });
}
