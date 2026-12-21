import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMock, loadMockCommand } from "@/lib/mockAdapter";
import { subscriptionSchema, type TSubscription } from "../../settings.types";

export async function getSubscription(signal?: AbortSignal): Promise<TSubscription> {
  if (env.apiMocks) return (await loadMock<TSubscription>("subscription")).data;
  return (await apiClient<TSubscription>("/subscription", { signal, schema: subscriptionSchema }))
    .data;
}

// The test payment step waits for the backend (open question Q25); this call only picks the plan.
export async function changePlan(planId: string): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("subscription.change-plan");
    return;
  }
  await apiClient("/subscription/change-plan", { method: "POST", body: { planId } });
}
