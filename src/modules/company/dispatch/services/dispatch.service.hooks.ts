"use client";

import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TCompleteDeliveryValues, TFailureReason } from "../dispatch.types";
import {
  completeDelivery,
  dispatchDelivery,
  failDelivery,
  getDeliveries,
  overrideDelivery,
  reissueCode,
  retryDelivery,
  returnDelivery,
  type TOverrideValues,
} from "./dispatch.service";

function useDispatchKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useDeliveries(statuses: string[]) {
  const keys = useDispatchKeys();
  return useInfiniteQuery({
    queryKey: keys.list("deliveries", { status: statuses.join(",") }),
    queryFn: ({ pageParam, signal }) => getDeliveries({ statuses, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
  });
}

// A delivery change moves the order, stock, invoice and the shop's due.
function useRefresh() {
  const queryClient = useQueryClient();
  const keys = useDispatchKeys();
  return () => queryClient.invalidateQueries({ queryKey: keys.root });
}

export function useDispatchDelivery() {
  const refresh = useRefresh();
  return useMutation({ mutationFn: dispatchDelivery, onSettled: refresh });
}

export function useCompleteDelivery(id: string) {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (input: { values: TCompleteDeliveryValues; idempotencyKey: string }) =>
      completeDelivery(id, input.values, input.idempotencyKey),
    onSettled: refresh,
  });
}

export function useFailDelivery(id: string) {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (values: { reason: TFailureReason; note: string }) => failDelivery(id, values),
    onSettled: refresh,
  });
}

export function useRetryDelivery(id: string) {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (memberId: string) => retryDelivery(id, memberId),
    onSettled: refresh,
  });
}

export function useReturnDelivery(id: string) {
  const refresh = useRefresh();
  return useMutation({ mutationFn: () => returnDelivery(id), onSettled: refresh });
}

export function useOverrideDelivery(id: string) {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (values: TOverrideValues) => overrideDelivery(id, values),
    onSettled: refresh,
  });
}

// No query: a code must not be cached or refetched. The caller keeps it in state while it shows.
export function useReissueCode(id: string) {
  return useMutation({ mutationFn: () => reissueCode(id), gcTime: 0 });
}
