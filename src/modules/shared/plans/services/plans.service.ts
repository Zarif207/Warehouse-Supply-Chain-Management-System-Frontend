import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMock } from "@/lib/mockAdapter";
import { planSchema, type TPlan } from "@/modules/company/settings/settings.types";

// `GET /plans` is the list of plans a company can choose. The pricing pages and the owner's
// subscription page read the same list.
export async function getPlans(signal?: AbortSignal): Promise<TPlan[]> {
  if (env.apiMocks) return (await loadMock<TPlan[]>("plans")).data;
  return (await apiClient<TPlan[]>("/plans", { signal, schema: z.array(planSchema) })).data;
}
