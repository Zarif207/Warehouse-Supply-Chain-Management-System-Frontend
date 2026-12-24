import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
import { putawayTaskSchema, type TPutawayLine, type TPutawayTask } from "../putaway.types";

export async function getPutawayTasks(signal?: AbortSignal): Promise<TPutawayTask[]> {
  if (env.apiMocks) {
    return (await loadMockRecords<TPutawayTask>("putaways", { limit: 100 })).data;
  }
  return (
    await apiClient<TPutawayTask[]>("/putaways", {
      query: { limit: 100 },
      signal,
      schema: z.array(putawayTaskSchema),
    })
  ).data;
}

export async function createPutaway(lines: TPutawayLine[]): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("putaways.create");
    return;
  }
  await apiClient("/putaways", { method: "POST", body: { lines } });
}
