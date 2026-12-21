import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { ApiError } from "@/lib/apiError";
import { loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import {
  stockCountSchema,
  type TCountLineInput,
  type TCountReason,
  type TStartCountValues,
  type TStockCount,
} from "../stock-counts.types";

const PAGE_SIZE = 20;

export async function getStockCounts(
  page: number,
  signal?: AbortSignal,
): Promise<TApiResult<TStockCount[], TOffsetMeta>> {
  if (env.apiMocks) return loadMockRecords<TStockCount>("stock-counts", { page, limit: PAGE_SIZE });
  return apiClient<TStockCount[], TOffsetMeta>("/stock-counts", {
    query: { page, limit: PAGE_SIZE },
    signal,
    schema: z.array(stockCountSchema),
  });
}

// `blind` mirrors the server for staff in the mock: the system's figure and the difference are not
// sent while a count is being made.
export async function getStockCount(
  id: string,
  blind: boolean,
  signal?: AbortSignal,
): Promise<TStockCount> {
  if (env.apiMocks) {
    const { data } = await loadMockRecords<TStockCount>("stock-counts", { limit: 1000 });
    const count = data.find((item) => item.id === id);
    if (!count) throw new ApiError({ status: 404, code: "NOT_FOUND", message: "Count not found." });
    if (!blind) return count;
    return {
      ...count,
      items: count.items.map((line) => {
        const blindLine = { ...line };
        delete blindLine.systemQtyAtStart;
        delete blindLine.difference;
        return blindLine;
      }),
    };
  }
  return (await apiClient<TStockCount>(`/stock-counts/${id}`, { signal, schema: stockCountSchema }))
    .data;
}

export async function startStockCount(values: TStartCountValues): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("stock-counts.create");
    return;
  }
  await apiClient("/stock-counts", { method: "POST", body: values });
}

export async function saveCountLines(id: string, lines: TCountLineInput[]): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("stock-counts.lines");
    return;
  }
  await apiClient(`/stock-counts/${id}/lines`, { method: "PATCH", body: { lines } });
}

export async function submitStockCount(id: string): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("stock-counts.submit");
    return;
  }
  await apiClient(`/stock-counts/${id}/submit`, { method: "POST" });
}

export async function approveCountLine(
  id: string,
  lineId: string,
  reason: TCountReason,
): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("stock-counts.lines.approve");
    return;
  }
  await apiClient(`/stock-counts/${id}/lines/${lineId}/approve`, {
    method: "POST",
    body: { reason },
  });
}

// F14: "Ask for recount", not a rejection. The counter counts the shelf again.
export async function recountCountLine(id: string, lineId: string): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("stock-counts.lines.recount");
    return;
  }
  await apiClient(`/stock-counts/${id}/lines/${lineId}/recount`, { method: "POST" });
}
