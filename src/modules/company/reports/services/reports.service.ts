import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMock } from "@/lib/mockAdapter";
import { reportsSchema, type TReports } from "../reports.types";

export async function getReports(signal?: AbortSignal): Promise<TReports> {
  if (env.apiMocks) return (await loadMock<TReports>("reports")).data;
  return (await apiClient<TReports>("/reports", { signal, schema: reportsSchema })).data;
}
