import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMock } from "@/lib/mockAdapter";
import { platformDashboardSchema, type TPlatformDashboard } from "../platform-dashboard.types";

export async function getPlatformDashboard(signal?: AbortSignal): Promise<TPlatformDashboard> {
  if (env.apiMocks) return (await loadMock<TPlatformDashboard>("platform.dashboard")).data;
  return (
    await apiClient<TPlatformDashboard>("/platform/dashboard", {
      signal,
      schema: platformDashboardSchema,
    })
  ).data;
}
