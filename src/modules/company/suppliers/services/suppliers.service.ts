import { z } from "zod";
import { apiClient } from "@/lib/apiClient";
import {
  purchaseOrderDetailSchema,
  purchaseOrderRowSchema,
  type TPurchaseOrderDetail,
  type TPurchaseOrderRow,
} from "@/modules/company/purchase-orders/purchase-orders.types";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import {
  supplierDetailSchema,
  supplierInvitationSchema,
  supplierSchema,
  type TSupplier,
  type TSupplierDetail,
  type TSupplierFilters,
  type TSupplierFormValues,
  type TSupplierInvitation,
} from "../suppliers.types";

const SUPPLIERS_PAGE_SIZE = 24;

export type TSupplierListParams = TSupplierFilters & { page: number };

export async function getSuppliers(
  params: TSupplierListParams,
  signal?: AbortSignal,
): Promise<TApiResult<TSupplier[], TOffsetMeta>> {
  const { page, query, access, owing } = params;
  return apiClient<TSupplier[], TOffsetMeta>("/suppliers", {
    query: {
      page,
      limit: SUPPLIERS_PAGE_SIZE,
      search: query.trim() || undefined,
      access: access === "all" ? undefined : access,
      owing: owing === "all" ? undefined : owing,
    },
    signal,
    schema: z.array(supplierSchema),
  });
}

export async function getSupplier(
  supplierId: string,
  signal?: AbortSignal,
): Promise<TSupplierDetail> {
  return (
    await apiClient<TSupplierDetail>(`/suppliers/${supplierId}`, {
      signal,
      schema: supplierDetailSchema,
    })
  ).data;
}

// Every supplier by name, for a list to choose from.
export async function getSupplierChoices(signal?: AbortSignal): Promise<TSupplier[]> {
  return (
    await apiClient<TSupplier[], TOffsetMeta>("/suppliers", {
      query: { limit: 100, sortBy: "name", sortOrder: "asc" },
      signal,
      schema: z.array(supplierSchema),
    })
  ).data;
}

// The newest orders of one supplier, for the time line of the supplier page.
export async function getSupplierOrders(
  supplierId: string,
  signal?: AbortSignal,
): Promise<TPurchaseOrderRow[]> {
  return (
    await apiClient<TPurchaseOrderRow[], TOffsetMeta>("/purchase-orders", {
      query: { supplierId, limit: 20, sortBy: "createdAt", sortOrder: "desc" },
      signal,
      schema: z.array(purchaseOrderRowSchema),
    })
  ).data;
}

// One order with what arrived.
export async function getSupplierOrder(
  orderId: string,
  signal?: AbortSignal,
): Promise<TPurchaseOrderDetail> {
  return (
    await apiClient<TPurchaseOrderDetail>(`/purchase-orders/${orderId}`, {
      signal,
      schema: purchaseOrderDetailSchema,
    })
  ).data;
}

// A field left empty is not sent, so the server keeps its own default.
export async function createSupplier(values: TSupplierFormValues): Promise<TSupplier> {
  const { name, phone, contactPerson, city, address, email, leadTimeDays } = values;
  return (
    await apiClient<TSupplier>("/suppliers", {
      method: "POST",
      body: {
        name: name.trim(),
        phone: phone.trim(),
        contactPerson: contactPerson.trim() || undefined,
        city: city.trim() || undefined,
        address: address.trim() || undefined,
        email: email.trim() || undefined,
        leadTimeDays: leadTimeDays.trim() ? Number(leadTimeDays) : undefined,
        paymentTermsDays: values.paymentTermsDays.trim()
          ? Number(values.paymentTermsDays)
          : undefined,
      },
      schema: supplierSchema,
    })
  ).data;
}

// Sends the portal invitation to the supplier's saved email. Sending again makes a new link.
export async function inviteSupplier(supplierId: string): Promise<TSupplierInvitation> {
  return (
    await apiClient<TSupplierInvitation>(`/suppliers/${supplierId}/invitations`, {
      method: "POST",
      schema: supplierInvitationSchema,
    })
  ).data;
}
