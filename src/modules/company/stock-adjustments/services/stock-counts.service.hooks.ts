"use client";

import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TCountLineInput, TCountReason, TStartCountValues } from "../stock-counts.types";
import {
  approveCountLine,
  getStockCount,
  getStockCounts,
  recountCountLine,
  saveCountLines,
  startStockCount,
  submitStockCount,
} from "./stock-counts.service";

function useCountKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useStockCounts() {
  const keys = useCountKeys();
  return useInfiniteQuery({
    queryKey: keys.list("stock-counts", {}),
    queryFn: ({ pageParam, signal }) => getStockCounts(pageParam, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
  });
}

// Staff get the blind projection, so the role is part of the key (see `createApiKeys`).
export function useStockCount(id: string) {
  const keys = useCountKeys();
  const { role } = useWorkspaceSession();
  return useQuery({
    queryKey: keys.detail("stock-counts", id),
    queryFn: ({ signal }) => getStockCount(id, role === "staff", signal),
  });
}

// An approved correction changes stock, so the whole company reloads.
function useRefresh() {
  const queryClient = useQueryClient();
  const keys = useCountKeys();
  return () => queryClient.invalidateQueries({ queryKey: keys.root });
}

export function useStartStockCount() {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (values: TStartCountValues) => startStockCount(values),
    onSuccess: refresh,
  });
}

export function useSaveCountLines(id: string) {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (lines: TCountLineInput[]) => saveCountLines(id, lines),
    onSettled: refresh,
  });
}

export function useSubmitStockCount(id: string) {
  const refresh = useRefresh();
  return useMutation({ mutationFn: () => submitStockCount(id), onSettled: refresh });
}

export function useApproveCountLine(id: string) {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (input: { lineId: string; reason: TCountReason }) =>
      approveCountLine(id, input.lineId, input.reason),
    onSettled: refresh,
  });
}

export function useRecountCountLine(id: string) {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (lineId: string) => recountCountLine(id, lineId),
    onSettled: refresh,
  });
}
