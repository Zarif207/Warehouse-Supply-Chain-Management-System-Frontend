import { z } from "zod";
import { apiClient } from "@/lib/apiClient";
import {
  productCodeSchema,
  putawayResultSchema,
  putawayTaskSchema,
  type TProductCode,
  type TPutawayLine,
  type TPutawayResult,
  type TPutawayTask,
} from "../putaway.types";

export async function getPutawayTasks(signal?: AbortSignal): Promise<TPutawayTask[]> {
  return (
    await apiClient<TPutawayTask[]>("/putaways", {
      query: { limit: 100 },
      signal,
      schema: z.array(putawayTaskSchema),
    })
  ).data;
}

export async function createPutaway(lines: TPutawayLine[]): Promise<TPutawayResult[]> {
  return (
    await apiClient<TPutawayResult[]>("/putaways", {
      method: "POST",
      body: { lines },
      schema: z.array(putawayResultSchema),
    })
  ).data;
}

// Products whose name, code or barcode contains the text.
export async function findProducts(search: string, signal?: AbortSignal): Promise<TProductCode[]> {
  return (
    await apiClient<TProductCode[]>("/products/lookup", {
      query: { search, limit: 20 },
      signal,
      schema: z.array(productCodeSchema),
    })
  ).data;
}
