import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { ApiError } from "@/lib/apiError";
import { loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
import {
  packingSchema,
  pickLineSchema,
  type TMissingInput,
  type TPackInput,
  type TPacking,
  type TPickInput,
  type TPickLine,
  type TResolveInput,
} from "../picking.types";

// Open and picked lines of one warehouse. A pick list is short, so one page of 200 is enough.
export async function getPickLines(
  warehouseId: string,
  signal?: AbortSignal,
): Promise<TPickLine[]> {
  if (env.apiMocks) {
    const { data } = await loadMockRecords<TPickLine>("pick-lists", {
      limit: 200,
      filter: (row) => !warehouseId || row.warehouse.id === warehouseId,
    });
    return data;
  }
  return (
    await apiClient<TPickLine[]>("/pick-lists", {
      query: { warehouseId: warehouseId || undefined, limit: 200 },
      signal,
      schema: z.array(pickLineSchema),
    })
  ).data;
}

export async function getPacking(orderId: string, signal?: AbortSignal): Promise<TPacking> {
  if (env.apiMocks) {
    const { data } = await loadMockRecords<TPacking>("sales-orders.packing", { limit: 100 });
    const packing = data.find((item) => item.salesOrder.id === orderId);
    if (!packing) {
      throw new ApiError({ status: 404, code: "NOT_FOUND", message: "Packing view not found." });
    }
    return packing;
  }
  return (
    await apiClient<TPacking>(`/sales-orders/${orderId}/packing`, {
      signal,
      schema: packingSchema,
    })
  ).data;
}

export async function pickLine(input: TPickInput): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("pick-lines.pick");
    return;
  }
  const { lineId, ...body } = input;
  await apiClient(`/pick-lines/${lineId}/pick`, { method: "POST", body });
}

export async function reportMissing(input: TMissingInput): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("pick-lines.missing");
    return;
  }
  await apiClient(`/pick-lines/${input.lineId}/missing`, {
    method: "POST",
    body: { quantityMissing: input.quantityMissing },
  });
}

export async function resolveMissing(input: TResolveInput): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("pick-lines.resolve");
    return;
  }
  await apiClient(`/pick-lines/${input.lineId}/resolve`, {
    method: "POST",
    body: { action: input.action },
  });
}

// Packing turns the order Packed and creates its invoice on the server.
export async function packOrder(input: TPackInput): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("sales-orders.pack");
    return;
  }
  await apiClient(`/sales-orders/${input.orderId}/pack`, {
    method: "POST",
    body: { lines: input.lines },
  });
}
