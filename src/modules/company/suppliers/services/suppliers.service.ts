import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { ApiError } from "@/lib/apiError";
import { loadMock, loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import {
  supplierDetailSchema,
  supplierPayablesSchema,
  supplierSchema,
  type TSupplier,
  type TSupplierDetail,
  type TSupplierFilters,
  type TSupplierFormValues,
  type TSupplierPayables,
  type TSupplierPaymentValues,
} from "../suppliers.types";

const SUPPLIERS_PAGE_SIZE = 20;

export type TSupplierListParams = TSupplierFilters & { page: number };

// Mock only: the real server filters, so this mirrors the filters of the page.
function matchesFilters(supplier: TSupplier, filters: TSupplierFilters) {
  const { query, access, owing } = filters;
  const owes = Number(supplier.due) > 0;
  if (access === "portal" && supplier.portalStatus === "NONE") return false;
  if (access === "phone" && supplier.portalStatus !== "NONE") return false;
  if (owing === "owed" && !owes) return false;
  if (owing === "clear" && owes) return false;
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return [supplier.name, supplier.contactPerson, supplier.phone].some((value) =>
    (value ?? "").toLowerCase().includes(needle),
  );
}

export async function getSuppliers(
  params: TSupplierListParams,
  signal?: AbortSignal,
): Promise<TApiResult<TSupplier[], TOffsetMeta>> {
  const { page, query, access, owing } = params;
  if (env.apiMocks) {
    return loadMockRecords<TSupplier>("suppliers", {
      page,
      limit: SUPPLIERS_PAGE_SIZE,
      filter: (supplier) => matchesFilters(supplier, { query, access, owing }),
    });
  }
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
  if (env.apiMocks) {
    // The mock keeps one detail file; rows of the list get an empty product list.
    const { data } = await loadMockRecords<TSupplier>("suppliers", { page: 1, limit: 1000 });
    const found = data.find((supplier) => supplier.id === supplierId);
    if (!found)
      throw new ApiError({ status: 404, code: "NOT_FOUND", message: "Supplier not found." });
    const detail = (await loadMock<TSupplierDetail>("suppliers.detail")).data;
    return { ...found, products: detail.id === found.id ? detail.products : [] };
  }
  return (
    await apiClient<TSupplierDetail>(`/suppliers/${supplierId}`, {
      signal,
      schema: supplierDetailSchema,
    })
  ).data;
}

export async function getSupplierPayables(
  supplierId: string,
  signal?: AbortSignal,
): Promise<TSupplierPayables> {
  if (env.apiMocks) {
    // The mock has one payables file, for one supplier. Others have nothing yet.
    const payables = (await loadMock<TSupplierPayables>("suppliers.payables")).data;
    if (payables.supplier.id === supplierId) return payables;
    const { data } = await loadMockRecords<TSupplier>("suppliers", { page: 1, limit: 1000 });
    const found = data.find((supplier) => supplier.id === supplierId);
    return {
      supplier: { id: supplierId, name: found?.name ?? "" },
      due: found?.due ?? "0.00",
      openingDue: found?.due ?? "0.00",
      receipts: [],
      payments: [],
      debitNotes: [],
    };
  }
  return (
    await apiClient<TSupplierPayables>(`/suppliers/${supplierId}/payables`, {
      signal,
      schema: supplierPayablesSchema,
    })
  ).data;
}

// Empty optional text is sent as null, so a cleared field really clears it.
function toBody(values: TSupplierFormValues) {
  return {
    name: values.name,
    contactPerson: values.contactPerson || null,
    phone: values.phone,
    email: values.email || null,
    address: values.address || null,
    leadTimeDays: values.leadTimeDays,
    paymentTermsDays: values.paymentTermsDays,
  };
}

export async function createSupplier(values: TSupplierFormValues): Promise<TSupplier> {
  if (env.apiMocks) return (await loadMockCommand<TSupplier>("suppliers.create")).data;
  return (
    await apiClient<TSupplier>("/suppliers", {
      method: "POST",
      body: toBody(values),
      schema: supplierSchema,
    })
  ).data;
}

export async function updateSupplier(
  supplierId: string,
  values: TSupplierFormValues,
): Promise<TSupplier> {
  if (env.apiMocks) return (await loadMockCommand<TSupplier>("suppliers.update")).data;
  return (
    await apiClient<TSupplier>(`/suppliers/${supplierId}`, {
      method: "PATCH",
      body: toBody(values),
      schema: supplierSchema,
    })
  ).data;
}

// Sends the portal invitation to the supplier's email.
export async function inviteSupplier(supplierId: string): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("suppliers.invite");
    return;
  }
  await apiClient(`/suppliers/${supplierId}/invitations`, { method: "POST" });
}

// The `Idempotency-Key` is made once per open payment form, so a double click or a retry after a
// timeout cannot record the same payment twice.
export async function paySupplier(
  supplierId: string,
  values: TSupplierPaymentValues,
  idempotencyKey: string,
): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("suppliers.payments.create");
    return;
  }
  await apiClient(`/suppliers/${supplierId}/payments`, {
    method: "POST",
    body: {
      amount: values.amount,
      method: values.method,
      paidOn: values.paidOn,
      reference: values.reference || null,
    },
    idempotencyKey,
  });
}
