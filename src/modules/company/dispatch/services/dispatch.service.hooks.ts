"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import {
  assignDelivery,
  completeDelivery,
  failDelivery,
  findDelivery,
  getDeliveries,
  getDeliveryOrder,
  getDeliveryPeople,
  getDispatchOrders,
  retryDelivery,
  sendOutDelivery,
} from "./dispatch.service";

function useDispatchKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

// Everything still moving, and the failed attempts that may wait for a new one.
export function useOpenDeliveries(enabled = true) {
  const keys = useDispatchKeys();
  return useQuery({
    queryKey: keys.list("deliveries", { status: "ASSIGNED,OUT,FAILED" }),
    queryFn: ({ signal }) => getDeliveries("ASSIGNED,OUT,FAILED", signal),
    enabled,
  });
}

export function useDelivery(deliveryId: string) {
  const keys = useDispatchKeys();
  return useQuery({
    queryKey: keys.detail("deliveries", deliveryId),
    queryFn: ({ signal }) => findDelivery(deliveryId, signal),
  });
}

export function useDispatchOrders(status: "PICKING" | "PACKED", enabled: boolean) {
  const keys = useDispatchKeys();
  return useQuery({
    queryKey: keys.list("sales-orders", { status, for: "dispatch" }),
    queryFn: ({ signal }) => getDispatchOrders(status, signal),
    enabled,
  });
}

export function useDeliveryOrder(salesOrderId: string | null) {
  const keys = useDispatchKeys();
  return useQuery({
    queryKey: keys.custom("sales-orders", salesOrderId ?? "none", "delivery"),
    queryFn: ({ signal }) => getDeliveryOrder(salesOrderId ?? "", signal),
    enabled: salesOrderId !== null,
  });
}

export function useDeliveryPeople(enabled: boolean) {
  const keys = useDispatchKeys();
  return useQuery({
    queryKey: keys.list("members", { role: "STAFF", for: "dispatch" }),
    queryFn: ({ signal }) => getDeliveryPeople(signal),
    enabled,
  });
}

// Every delivery change moves orders, stock and money, so the company's data is read again. The
// refusals are written beside the button that was pressed.
function useDeliveryMutation<TInput>(mutationFn: (input: TInput) => Promise<void>) {
  const client = useQueryClient();
  const keys = useDispatchKeys();
  return useMutation({
    mutationFn,
    meta: { showsErrorInPlace: true },
    onSuccess: () => client.invalidateQueries({ queryKey: keys.root }),
  });
}

export function useAssignDelivery() {
  return useDeliveryMutation(assignDelivery);
}

export function useRetryDelivery() {
  return useDeliveryMutation(retryDelivery);
}

export function useSendOutDelivery() {
  return useDeliveryMutation(sendOutDelivery);
}

export function useCompleteDelivery() {
  return useDeliveryMutation(completeDelivery);
}

export function useFailDelivery() {
  return useDeliveryMutation(failDelivery);
}
