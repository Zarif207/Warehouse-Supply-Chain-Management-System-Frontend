"use client";

import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TReturnFilters, TReturnFormValues } from "../returns.types";
import { createReturn, decideQuarantine, getQuarantine, getReturns } from "./returns.service";

function useReturnKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useReturns(filters: TReturnFilters) {
  const keys = useReturnKeys();
  return useInfiniteQuery({
    queryKey: keys.list("returns", { ...filters }),
    queryFn: ({ pageParam, signal }) => getReturns({ ...filters, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
  });
}

export function useQuarantine() {
  const keys = useReturnKeys();
  return useQuery({
    queryKey: keys.custom("quarantine"),
    queryFn: ({ signal }) => getQuarantine(signal),
  });
}

// A return and its decision move stock, the shop's due and inventory, so the company reloads.
function useRefresh() {
  const queryClient = useQueryClient();
  const keys = useReturnKeys();
  return () => queryClient.invalidateQueries({ queryKey: keys.root });
}

export function useCreateReturn() {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (values: TReturnFormValues) => createReturn(values),
    onSuccess: refresh,
  });
}

export function useDecideQuarantine() {
  const refresh = useRefresh();
  return useMutation({ mutationFn: decideQuarantine, onSettled: refresh });
}
