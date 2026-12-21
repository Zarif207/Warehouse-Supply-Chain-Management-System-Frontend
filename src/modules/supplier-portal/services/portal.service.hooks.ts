"use client";

import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usePortalCompany } from "../portal-company";
import {
  answerPortalOrder,
  getPortalDashboard,
  getPortalOrder,
  getPortalOrders,
  getPortalPayables,
  type TPortalAnswer,
} from "./portal.service";

export function usePortalOrders(status: string) {
  const { company, keys } = usePortalCompany();
  return useInfiniteQuery({
    queryKey: keys.list("portal-orders", { status }),
    queryFn: ({ pageParam, signal }) =>
      getPortalOrders({ companyId: company.id }, status, pageParam, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
  });
}

export function usePortalOrder(id: string) {
  const { company, keys } = usePortalCompany();
  return useQuery({
    queryKey: keys.detail("portal-orders", id),
    queryFn: ({ signal }) => getPortalOrder({ companyId: company.id }, id, signal),
  });
}

export function usePortalDashboard() {
  const { company, keys } = usePortalCompany();
  return useQuery({
    queryKey: keys.custom("portal-dashboard"),
    queryFn: ({ signal }) => getPortalDashboard({ companyId: company.id }, signal),
  });
}

export function usePortalPayables() {
  const { company, keys } = usePortalCompany();
  return useQuery({
    queryKey: keys.custom("portal-payables"),
    queryFn: ({ signal }) => getPortalPayables({ companyId: company.id }, signal),
  });
}

// An answer changes the order, the dashboard counts and the lists, so the portal cache reloads.
export function useAnswerPortalOrder(id: string) {
  const { company, keys } = usePortalCompany();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (answer: TPortalAnswer) => answerPortalOrder({ companyId: company.id }, id, answer),
    onSettled: () => queryClient.invalidateQueries({ queryKey: keys.root }),
  });
}
