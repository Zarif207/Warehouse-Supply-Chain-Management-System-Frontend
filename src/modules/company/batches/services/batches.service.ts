import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { ApiError } from "@/lib/apiError";
import { loadMock, loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import {
  batchBlockResultSchema,
  batchJourneySchema,
  batchSchema,
  recallResultSchema,
  type TBatch,
  type TBatchBlockResult,
  type TBatchFilters,
  type TBatchJourney,
  type TRecallResult,
} from "../batches.types";

const PAGE_SIZE = 20;

// Mock only: the real server filters, so this mirrors the filters of the page.
function matchesBatch(batch: TBatch, filters: TBatchFilters) {
  if (filters.status !== "all" && batch.status !== filters.status) return false;
  if (filters.expiry === "soon" && !batch.isExpiringSoon) return false;
  if (filters.expiry === "expired" && !batch.isExpired) return false;
  const needle = filters.query.trim().toLowerCase();
  if (!needle) return true;
  return `${batch.batchNumber} ${batch.product.name} ${batch.product.sku}`
    .toLowerCase()
    .includes(needle);
}

export async function getBatches(
  filters: TBatchFilters,
  page: number,
  signal?: AbortSignal,
): Promise<TApiResult<TBatch[], TOffsetMeta>> {
  if (env.apiMocks) {
    return loadMockRecords<TBatch>("batches", {
      page,
      limit: PAGE_SIZE,
      filter: (batch) => matchesBatch(batch, filters),
    });
  }
  return apiClient<TBatch[], TOffsetMeta>("/batches", {
    query: {
      page,
      limit: PAGE_SIZE,
      search: filters.query || undefined,
      status: filters.status === "all" ? undefined : filters.status,
      expiry: filters.expiry === "all" ? undefined : filters.expiry,
    },
    signal,
    schema: z.array(batchSchema),
  });
}

export async function getBatchJourney(id: string, signal?: AbortSignal): Promise<TBatchJourney> {
  if (env.apiMocks) {
    // The mock has one full journey. Any other batch shows its list row with no history.
    const journey = (await loadMock<TBatchJourney>("batches.journey")).data;
    if (journey.batch.id === id) return journey;
    const { data } = await loadMockRecords<TBatch>("batches", { limit: 200 });
    const batch = data.find((item) => item.id === id);
    if (!batch) throw new ApiError({ status: 404, code: "NOT_FOUND", message: "Batch not found." });
    return { batch, statusHistory: [], movements: [], locations: [], recipients: [] };
  }
  return (
    await apiClient<TBatchJourney>(`/batches/${id}/journey`, { signal, schema: batchJourneySchema })
  ).data;
}

export async function setBatchBlocked(
  id: string,
  blocked: boolean,
  reason: string,
): Promise<TBatchBlockResult | null> {
  if (env.apiMocks) {
    const result = await loadMockCommand<TBatchBlockResult>(
      blocked ? "batches.block" : "batches.unblock",
    );
    return result.data;
  }
  const result = await apiClient<TBatchBlockResult>(
    `/batches/${id}/${blocked ? "block" : "unblock"}`,
    { method: "POST", body: { reason }, schema: batchBlockResultSchema },
  );
  return result.data;
}

export async function sendRecall(id: string, message: string): Promise<TRecallResult> {
  if (env.apiMocks) return (await loadMockCommand<TRecallResult>("batches.recall")).data;
  return (
    await apiClient<TRecallResult>(`/batches/${id}/recalls`, {
      method: "POST",
      body: { message },
      schema: recallResultSchema,
    })
  ).data;
}
