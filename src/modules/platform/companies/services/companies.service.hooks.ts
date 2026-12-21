"use client";

import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { platformKeys } from "../../platform-keys";
import type { TCompanyFilters } from "../companies.types";
import { getCompanies, runCompanyCommand, type TCompanyCommand } from "./companies.service";

export function useCompanies(filters: TCompanyFilters) {
  return useInfiniteQuery({
    queryKey: platformKeys.list("companies", filters),
    queryFn: ({ pageParam, signal }) => getCompanies(filters, pageParam, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
  });
}

// Suspending changes the counts on the dashboard too, so the whole platform cache reloads.
export function useCompanyCommand() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: { id: string; command: TCompanyCommand }) =>
      runCompanyCommand(input.id, input.command),
    onSettled: () => queryClient.invalidateQueries({ queryKey: platformKeys.root }),
  });
}
