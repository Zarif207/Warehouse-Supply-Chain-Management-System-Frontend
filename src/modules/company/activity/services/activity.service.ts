import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMockRecords } from "@/lib/mockAdapter";
import { activityRecordSchema, type TActivityRecord } from "../activity.types";

// The latest changes of the company. A manager only gets the warehouses they work in.
export async function getActivities(
  warehouseId: string | null,
  signal?: AbortSignal,
): Promise<TActivityRecord[]> {
  if (env.apiMocks)
    return (await loadMockRecords<TActivityRecord>("activities", { limit: 1000 })).data;
  return (
    await apiClient<TActivityRecord[]>("/activities", {
      query: { limit: 100, warehouseId: warehouseId ?? undefined },
      signal,
      schema: z.array(activityRecordSchema),
    })
  ).data;
}
