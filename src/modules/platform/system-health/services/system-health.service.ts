import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMock } from "@/lib/mockAdapter";
import { healthCheckSchema, type THealthCheck } from "../system-health.types";

export async function getHealth(signal?: AbortSignal): Promise<THealthCheck[]> {
  if (env.apiMocks) return (await loadMock<THealthCheck[]>("platform.health")).data;
  return (
    await apiClient<THealthCheck[]>("/platform/health", {
      signal,
      schema: z.array(healthCheckSchema),
    })
  ).data;
}
