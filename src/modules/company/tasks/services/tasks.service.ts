import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMock } from "@/lib/mockAdapter";
import { tasksSchema, type TTasks } from "../tasks.types";

export async function getTasks(signal?: AbortSignal): Promise<TTasks> {
  if (env.apiMocks) return (await loadMock<TTasks>("tasks")).data;
  return (await apiClient<TTasks>("/tasks", { signal, schema: tasksSchema })).data;
}
