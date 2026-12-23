import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMock } from "@/lib/mockAdapter";
import {
  managementDashboardSchema,
  staffDashboardSchema,
  type TManagementDashboard,
  type TStaffDashboard,
} from "../dashboard.types";

// The mock has one file per role, like the real server answers one payload per role.
export async function getDashboard(
  role: "owner" | "manager",
  signal?: AbortSignal,
): Promise<TManagementDashboard> {
  if (env.apiMocks) return (await loadMock<TManagementDashboard>(`dashboard.${role}`)).data;
  return (
    await apiClient<TManagementDashboard>("/dashboard", {
      signal,
      schema: managementDashboardSchema,
    })
  ).data;
}

export async function getStaffDashboard(signal?: AbortSignal): Promise<TStaffDashboard> {
  if (env.apiMocks) return (await loadMock<TStaffDashboard>("dashboard.staff")).data;
  return (await apiClient<TStaffDashboard>("/dashboard", { signal, schema: staffDashboardSchema }))
    .data;
}
