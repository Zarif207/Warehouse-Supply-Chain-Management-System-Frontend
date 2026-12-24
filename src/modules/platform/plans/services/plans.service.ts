import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMock, loadMockCommand } from "@/lib/mockAdapter";
import {
  platformPlanSchema,
  platformSettingsSchema,
  type TPlanChange,
  type TPlatformPlan,
  type TPlatformSettings,
} from "../plans.types";

export async function getPlatformPlans(signal?: AbortSignal): Promise<TPlatformPlan[]> {
  if (env.apiMocks) return (await loadMock<TPlatformPlan[]>("platform.plans")).data;
  return (
    await apiClient<TPlatformPlan[]>("/platform/plans", {
      signal,
      schema: z.array(platformPlanSchema),
    })
  ).data;
}

export async function updatePlatformPlan(id: string, change: TPlanChange): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("platform.plans.update");
    return;
  }
  await apiClient(`/platform/plans/${id}`, { method: "PATCH", body: change });
}

export async function getPlatformSettings(signal?: AbortSignal): Promise<TPlatformSettings> {
  if (env.apiMocks) return (await loadMock<TPlatformSettings>("platform.settings")).data;
  return (
    await apiClient<TPlatformSettings>("/platform/settings", {
      signal,
      schema: platformSettingsSchema,
    })
  ).data;
}

export async function updatePlatformSettings(change: Partial<TPlatformSettings>): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("platform.settings.update");
    return;
  }
  await apiClient("/platform/settings", { method: "PATCH", body: change });
}
