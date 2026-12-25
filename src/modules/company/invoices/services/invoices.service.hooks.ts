"use client";

import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TPaymentBody } from "../invoices.types";
import {
  getInvoice,
  getInvoices,
  getInvoicesSince,
  getOrderMoney,
  getShopAccount,
  getShopContact,
  recordPayment,
} from "./invoices.service";

function useInvoiceKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useInvoices(search: string) {
  const keys = useInvoiceKeys();
  return useInfiniteQuery({
    queryKey: keys.list("invoices", { search }),
    queryFn: ({ pageParam, signal }) => getInvoices({ search, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
    placeholderData: keepPreviousData,
  });
}

export function useRecentInvoices(sinceDay: string) {
  const keys = useInvoiceKeys();
  return useQuery({
    queryKey: keys.custom("invoices", "since", sinceDay),
    queryFn: ({ signal }) => getInvoicesSince(sinceDay, signal),
  });
}

export function useInvoice(id: string) {
  const keys = useInvoiceKeys();
  return useQuery({
    queryKey: keys.detail("invoices", id),
    queryFn: ({ signal }) => getInvoice(id, signal),
  });
}

export function useOrderMoney(orderId: string) {
  const keys = useInvoiceKeys();
  return useQuery({
    queryKey: keys.custom("sales-orders", "money", orderId),
    queryFn: ({ signal }) => getOrderMoney(orderId, signal),
    enabled: orderId !== "",
  });
}

export function useShopAccount(shopId: string, enabled = true) {
  const keys = useInvoiceKeys();
  return useQuery({
    queryKey: keys.custom("shops", "account", shopId),
    queryFn: ({ signal }) => getShopAccount(shopId, signal),
    enabled: enabled && shopId !== "",
  });
}

export function useShopContact(shopId: string, enabled = true) {
  const keys = useInvoiceKeys();
  return useQuery({
    queryKey: keys.custom("shops", "contact", shopId),
    queryFn: ({ signal }) => getShopContact(shopId, signal),
    enabled: enabled && shopId !== "",
  });
}

// Owners and managers may record for any shop they see; staff only for a shop they sell to.
export function useCanRecordPayment(shopId: string) {
  const { role, membership } = useWorkspaceSession();
  const isStaff = role === "staff";
  const { data } = useShopContact(shopId, isStaff);
  if (!isStaff) return true;
  return membership.permissions.isSalesRep && data?.assignedSr?.id === membership.id;
}

export function useRecordPayment(shopId: string) {
  const queryClient = useQueryClient();
  const keys = useInvoiceKeys();
  return useMutation({
    mutationFn: (input: { body: TPaymentBody; idempotencyKey: string }) =>
      recordPayment(shopId, input.body, input.idempotencyKey),
    // A payment changes the shop, its orders and its invoices. Also after a refusal: the amount
    // that is owed may have changed meanwhile.
    onSettled: () => queryClient.invalidateQueries({ queryKey: keys.root }),
    meta: { showsErrorInPlace: true },
  });
}
