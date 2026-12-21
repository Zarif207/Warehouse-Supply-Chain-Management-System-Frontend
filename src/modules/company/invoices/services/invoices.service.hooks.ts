"use client";

import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TInvoiceFilters } from "../invoices.types";
import { getInvoice, getInvoiceRevisions, getInvoices } from "./invoices.service";

function useInvoiceKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useInvoices(filters: TInvoiceFilters) {
  const keys = useInvoiceKeys();
  return useInfiniteQuery({
    queryKey: keys.list("invoices", { ...filters }),
    queryFn: ({ pageParam, signal }) => getInvoices({ ...filters, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
  });
}

export function useInvoice(id: string) {
  const keys = useInvoiceKeys();
  return useQuery({
    queryKey: keys.detail("invoices", id),
    queryFn: ({ signal }) => getInvoice(id, signal),
  });
}

export function useInvoiceRevisions(salesOrderId: string, invoiceNumber: string) {
  const keys = useInvoiceKeys();
  return useQuery({
    queryKey: keys.custom("invoices", "revisions", salesOrderId),
    queryFn: ({ signal }) => getInvoiceRevisions(salesOrderId, invoiceNumber, signal),
    enabled: !!salesOrderId,
  });
}
