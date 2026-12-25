"use client";

import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQueries,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { usePortalCompany } from "../portal-company";
import type { TPortalAnswer, TPortalOrderQuery, TPortalOrderStatus } from "../portal.types";
import {
  answerPortalOrder,
  getPortalDashboard,
  getPortalOrder,
  getPortalOrders,
  getPortalPayables,
} from "./portal.service";

const PAGE_SIZE = 20;
// The most one call gives, for a chip that joins several statuses.
const MOST = 100;

export function usePortalOrders(query: TPortalOrderQuery, enabled = true) {
  const { keys } = usePortalCompany();
  return useQuery({
    queryKey: keys.list("portal-orders", { ...query }),
    queryFn: ({ signal }) => getPortalOrders(query, signal),
    enabled,
  });
}

// One status, or all of them, newest first and page by page.
export function usePortalOrderPages(
  filters: { status?: TPortalOrderStatus; search: string },
  enabled = true,
) {
  const { keys } = usePortalCompany();
  return useInfiniteQuery({
    queryKey: keys.list("portal-orders", { ...filters, paged: true }),
    queryFn: ({ pageParam, signal }) =>
      getPortalOrders({ ...filters, page: pageParam, limit: PAGE_SIZE }, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
    placeholderData: keepPreviousData,
    enabled,
  });
}

// `GET /portal/purchase-orders` takes one status at a time, so a chip of several asks together.
export function usePortalOrderGroup(statuses: readonly TPortalOrderStatus[], search: string) {
  const { keys } = usePortalCompany();
  return useQueries({
    queries: statuses.map((status) => {
      const query: TPortalOrderQuery = { status, search, page: 1, limit: MOST };
      return {
        queryKey: keys.list("portal-orders", { ...query }),
        queryFn: ({ signal }: { signal: AbortSignal }) => getPortalOrders(query, signal),
        placeholderData: keepPreviousData,
      };
    }),
  });
}

export function usePortalOrder(id: string) {
  const { keys } = usePortalCompany();
  return useQuery({
    queryKey: keys.detail("portal-orders", id),
    queryFn: ({ signal }) => getPortalOrder(id, signal),
  });
}

export function usePortalDashboard() {
  const { keys } = usePortalCompany();
  return useQuery({
    queryKey: keys.custom("portal-dashboard"),
    queryFn: ({ signal }) => getPortalDashboard(signal),
  });
}

export function usePortalPayables() {
  const { keys } = usePortalCompany();
  return useQuery({
    queryKey: keys.custom("portal-payables"),
    queryFn: ({ signal }) => getPortalPayables(signal),
  });
}

// An answer changes the order, the dashboard counts and the lists, so the portal cache reloads. A
// 409 means the company moved the order first; the reload then shows what happened.
export function useAnswerPortalOrder(id: string) {
  const { keys } = usePortalCompany();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (answer: TPortalAnswer) => answerPortalOrder(id, answer),
    // The page shows the answer at once, so the buttons cannot be used a second time.
    onSuccess: (order) => queryClient.setQueryData(keys.detail("portal-orders", id), order),
    // Not awaited: the caller hears the result before the reload can replace its screen.
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: keys.root });
    },
    meta: { showsErrorInPlace: true },
  });
}
