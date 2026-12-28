import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import {
  transferSchema,
  warehouseRefSchema,
  transferSuggestionSchema,
  type TReceiveInput,
  type TTransfer,
  type TTransferDestination,
  type TTransferFormValues,
  type TTransferSuggestion,
} from "../transfers.types";

const PAGE_SIZE = 20;

export async function getTransfers(
  page: number,
  signal?: AbortSignal,
): Promise<TApiResult<TTransfer[], TOffsetMeta>> {
  if (env.apiMocks) return loadMockRecords<TTransfer>("transfers", { page, limit: PAGE_SIZE });
  return apiClient<TTransfer[], TOffsetMeta>("/transfers", {
    query: { page, limit: PAGE_SIZE },
    signal,
    schema: z.array(transferSchema),
  });
}

// Owner and manager only. The screen shows the first suggestion and a manager decides.
export async function getTransferSuggestions(signal?: AbortSignal): Promise<TTransferSuggestion[]> {
  if (env.apiMocks) {
    return (await loadMockRecords<TTransferSuggestion>("transfers.suggestions", { limit: 20 }))
      .data;
  }
  return (
    await apiClient<TTransferSuggestion[]>("/transfers/suggestions", {
      query: { page: 1, limit: 20 },
      signal,
      schema: z.array(transferSuggestionSchema),
    })
  ).data;
}

// Any active warehouse of the company can receive a transfer, even one a manager does not run.
export async function getTransferDestinations(
  signal?: AbortSignal,
): Promise<TTransferDestination[]> {
  if (env.apiMocks)
    return (await loadMockRecords<TTransferDestination>("warehouses", { limit: 100 })).data;
  return (
    await apiClient<TTransferDestination[]>("/transfers/destinations", {
      signal,
      schema: z.array(warehouseRefSchema),
    })
  ).data;
}

export async function createTransfer(values: TTransferFormValues): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("transfers.create");
    return;
  }
  await apiClient("/transfers", { method: "POST", body: values });
}

type TTransferCommand = "send" | "cancel";

// `send` moves the pieces out of the first warehouse; `cancel` only works on a draft.
export async function runTransferCommand(id: string, command: TTransferCommand): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand(`transfers.${command}`);
    return;
  }
  await apiClient(`/transfers/${id}/${command}`, { method: "POST" });
}

export async function receiveTransfer(id: string, input: TReceiveInput): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("transfers.receive");
    return;
  }
  await apiClient(`/transfers/${id}/receive`, { method: "POST", body: input });
}
