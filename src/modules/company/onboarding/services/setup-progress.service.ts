import { apiClient } from "@/lib/apiClient";
import type { TOffsetMeta } from "@/types/api/envelope";

// The five steps of screen 3.3, each read from the total of its list.
export type TSetupStep = "warehouse" | "team" | "supplier" | "product" | "shop";

const paths: Record<TSetupStep, { path: string; needed: number }> = {
  warehouse: { path: "/warehouses", needed: 1 },
  // The owner is a member already, so a team starts with the second one.
  team: { path: "/members", needed: 2 },
  supplier: { path: "/suppliers", needed: 1 },
  product: { path: "/products", needed: 1 },
  shop: { path: "/shops", needed: 1 },
};

export const setupSteps = Object.keys(paths) as TSetupStep[];

export async function getSetupStep(step: TSetupStep, signal?: AbortSignal): Promise<boolean> {
  const { path, needed } = paths[step];
  const { meta } = await apiClient<unknown[], TOffsetMeta>(path, { query: { limit: 1 }, signal });
  return (meta?.total ?? 0) >= needed;
}
