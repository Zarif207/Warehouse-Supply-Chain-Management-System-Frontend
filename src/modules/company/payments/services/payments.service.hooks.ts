"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TPaymentFormValues } from "../payments.types";
import {
  getCollections,
  getShopLedger,
  handInPayment,
  recordShopPayment,
  reversePayment,
} from "./payments.service";

function usePaymentKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useShopLedger(shopId: string) {
  const keys = usePaymentKeys();
  return useQuery({
    queryKey: keys.custom("shops", "ledger", shopId),
    queryFn: ({ signal }) => getShopLedger(shopId, signal),
  });
}

export function useCollections(enabled: boolean) {
  const keys = usePaymentKeys();
  return useQuery({
    queryKey: keys.custom("collections"),
    queryFn: ({ signal }) => getCollections(signal),
    enabled,
  });
}

// A payment changes the shop's due, its bills, the order payment status and the collections.
function useRefresh() {
  const queryClient = useQueryClient();
  const keys = usePaymentKeys();
  return () => queryClient.invalidateQueries({ queryKey: keys.root });
}

export function useRecordPayment(shopId: string) {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (input: { values: TPaymentFormValues; idempotencyKey: string }) =>
      recordShopPayment(shopId, input.values, input.idempotencyKey),
    onSuccess: refresh,
  });
}

export function useHandInPayment() {
  const refresh = useRefresh();
  return useMutation({ mutationFn: handInPayment, onSettled: refresh });
}

export function useReversePayment() {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (input: { paymentId: string; reason: string }) =>
      reversePayment(input.paymentId, input.reason),
    onSettled: refresh,
  });
}
