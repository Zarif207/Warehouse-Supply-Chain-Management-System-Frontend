"use client";

import { useEffect } from "react";
import { useCompanies } from "../../companies/services/companies.service.hooks";

// The counts and the trial calendar need every company, so the remaining pages are read one by one.
export function useAllCompanies() {
  const query = useCompanies({ q: "", status: "all", plan: "all" });
  const { hasNextPage, isFetchingNextPage, isError, fetchNextPage } = query;

  useEffect(() => {
    if (hasNextPage && !isFetchingNextPage && !isError) void fetchNextPage();
  }, [hasNextPage, isFetchingNextPage, isError, fetchNextPage]);

  return {
    companies: query.data?.pages.flatMap((page) => page.data) ?? [],
    // A count from only some of the pages would be wrong, so wait for the last one.
    isPending: !isError && (query.isPending || hasNextPage),
    isError,
    error: query.error,
    refetch: query.refetch,
  };
}
