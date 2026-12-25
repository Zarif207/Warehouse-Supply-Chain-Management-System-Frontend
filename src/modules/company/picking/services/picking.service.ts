import { apiClient } from "@/lib/apiClient";
import {
  packingSchema,
  pickLineSchema,
  pickOrderSchema,
  pickTasksSchema,
  type TPacking,
  type TPickInput,
  type TPickLine,
  type TPickOrder,
  type TPickTask,
} from "../picking.types";

// The largest page the backend gives.
const PAGE_SIZE = 100;

export async function getPickLines(
  salesOrderId: string | null,
  signal?: AbortSignal,
): Promise<TPickLine[]> {
  const lines: TPickLine[] = [];
  for (let page = 1; ; page += 1) {
    const { data } = await apiClient<TPickLine[]>("/pick-lists", {
      query: { salesOrderId: salesOrderId ?? undefined, page, limit: PAGE_SIZE },
      signal,
      schema: pickLineSchema.array(),
    });
    lines.push(...data);
    if (data.length < PAGE_SIZE) return lines;
  }
}

export async function getPickTasks(signal?: AbortSignal): Promise<TPickTask[]> {
  const { data } = await apiClient("/tasks", { signal, schema: pickTasksSchema });
  return data.picking;
}

export async function getPickOrder(
  salesOrderId: string,
  signal?: AbortSignal,
): Promise<TPickOrder> {
  const { data } = await apiClient(`/sales-orders/${salesOrderId}`, {
    signal,
    schema: pickOrderSchema,
  });
  return data;
}

export async function getPacking(salesOrderId: string, signal?: AbortSignal): Promise<TPacking> {
  const { data } = await apiClient(`/sales-orders/${salesOrderId}/packing`, {
    signal,
    schema: packingSchema,
  });
  return data;
}

export async function startPicking(salesOrderId: string): Promise<void> {
  await apiClient(`/sales-orders/${salesOrderId}/start-picking`, { method: "POST" });
}

export async function pickPieces(input: TPickInput): Promise<void> {
  const { lineId, ...body } = input;
  await apiClient(`/pick-lines/${lineId}/pick`, { method: "POST", body });
}

export type TPackInput = {
  salesOrderId: string;
  lines: { salesOrderItemId: string; scanned: number }[];
};

// Packing makes the invoice; the order that comes back carries it.
export async function packOrder(input: TPackInput): Promise<TPickOrder> {
  const { data } = await apiClient(`/sales-orders/${input.salesOrderId}/pack`, {
    method: "POST",
    body: { lines: input.lines },
    schema: pickOrderSchema,
  });
  return data;
}
