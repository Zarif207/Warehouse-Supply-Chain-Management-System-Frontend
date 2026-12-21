import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMockRecords } from "@/lib/mockAdapter";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import { alertSchema, type TAlert } from "../alerts.types";

const PAGE_SIZE = 20;

export async function getAlerts(
  page: number,
  signal?: AbortSignal,
): Promise<TApiResult<TAlert[], TOffsetMeta>> {
  if (env.apiMocks) return loadMockRecords<TAlert>("alerts", { page, limit: PAGE_SIZE });
  return apiClient<TAlert[], TOffsetMeta>("/alerts", {
    query: { page, limit: PAGE_SIZE },
    signal,
    schema: z.array(alertSchema),
  });
}
