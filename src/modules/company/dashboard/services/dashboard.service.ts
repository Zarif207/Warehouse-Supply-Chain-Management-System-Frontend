import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMock } from "@/lib/mockAdapter";
import {
  managementDashboardSchema,
  salesDashboardSchema,
  type TManagementDashboard,
  type TSalesDashboard,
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

export async function getSalesDashboard(signal?: AbortSignal): Promise<TSalesDashboard> {
  if (env.apiMocks) return (await loadMock<TSalesDashboard>("dashboard.sales")).data;
  return (
    await apiClient<TSalesDashboard>("/dashboard/sales", { signal, schema: salesDashboardSchema })
  ).data;
}
