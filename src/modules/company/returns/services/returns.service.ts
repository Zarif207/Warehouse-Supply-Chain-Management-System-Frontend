import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import {
  quarantineRowSchema,
  returnSchema,
  type TDecisionInput,
  type TQuarantineRow,
  type TReturn,
  type TReturnFilters,
  type TReturnFormValues,
} from "../returns.types";

const PAGE_SIZE = 20;

export async function getReturns(
  params: TReturnFilters & { page: number },
  signal?: AbortSignal,
): Promise<TApiResult<TReturn[], TOffsetMeta>> {
  const { page, status } = params;
  if (env.apiMocks) {
    return loadMockRecords<TReturn>("returns", {
      page,
      limit: PAGE_SIZE,
      filter: (row) => status === "all" || row.status === status,
    });
  }
  return apiClient<TReturn[], TOffsetMeta>("/returns", {
    query: { page, limit: PAGE_SIZE, status: status === "all" ? undefined : status },
    signal,
    schema: z.array(returnSchema),
  });
}

// Pieces waiting in quarantine. The rows of one return carry its number in `sourceId`.
export async function getQuarantine(signal?: AbortSignal): Promise<TQuarantineRow[]> {
  if (env.apiMocks) {
    return (await loadMockRecords<TQuarantineRow>("quarantine", { limit: 200 })).data;
  }
  return (
    await apiClient<TQuarantineRow[]>("/quarantine", {
      query: { limit: 200 },
      signal,
      schema: z.array(quarantineRowSchema),
    })
  ).data;
}

export async function createReturn(values: TReturnFormValues): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("sales-orders.returns.create");
    return;
  }
  await apiClient(`/sales-orders/${values.salesOrderId}/returns`, {
    method: "POST",
    body: { lines: values.lines },
  });
}

export async function decideQuarantine(input: TDecisionInput): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand(
      input.disposition === "PUT_BACK"
        ? "quarantine.put-back"
        : input.disposition === "DISPOSE"
          ? "quarantine.dispose"
          : "quarantine.return-to-supplier",
    );
    return;
  }
  await apiClient(`/quarantine/${input.stockBalanceId}/decisions`, {
    method: "POST",
    body: {
      sourceType: "SHOP_RETURN",
      sourceId: input.returnId,
      quantity: input.quantity,
      disposition: input.disposition,
      targetShelfId: input.targetShelfId,
      note: input.note,
    },
  });
}
