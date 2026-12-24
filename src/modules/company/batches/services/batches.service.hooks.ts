"use client";

import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TBatchFilters } from "../batches.types";
import { getBatches, getBatchJourney, sendRecall, setBatchBlocked } from "./batches.service";

function useBatchKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useBatches(filters: TBatchFilters) {
  const keys = useBatchKeys();
  return useInfiniteQuery({
    queryKey: keys.list("batches", { ...filters }),
    queryFn: ({ pageParam, signal }) => getBatches(filters, pageParam, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
  });
}

export function useBatchJourney(id: string) {
  const keys = useBatchKeys();
  return useQuery({
    queryKey: keys.detail("batches", id),
    queryFn: ({ signal }) => getBatchJourney(id, signal),
  });
}

// Blocking changes reservations, so every cached list of the company reloads.
export function useBlockBatch(id: string) {
  const queryClient = useQueryClient();
  const keys = useBatchKeys();
  return useMutation({
    mutationFn: (input: { blocked: boolean; reason: string }) =>
      setBatchBlocked(id, input.blocked, input.reason),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: keys.root }),
  });
}

export function useSendRecall(id: string) {
  return useMutation({ mutationFn: (message: string) => sendRecall(id, message) });
}
