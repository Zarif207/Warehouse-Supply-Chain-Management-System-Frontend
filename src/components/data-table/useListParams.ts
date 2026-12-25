"use client";

import { useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { setUrlParams } from "@/lib/urlFilters";

// Filters, search, sort and page of a list live in the URL, so a link shows the same view.
// The component that calls this needs a Suspense boundary above it.
export function useListParams<const TKey extends string>(keys: readonly TKey[]) {
  const searchParams = useSearchParams();
  const values = Object.fromEntries(
    keys.map((key) => [key, searchParams.get(key) ?? ""]),
  ) as Record<TKey, string>;
  const search = searchParams.get("search") ?? "";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  const set = useCallback((key: TKey | "search", value: string) => {
    setUrlParams({ [key]: value, page: "" });
  }, []);
  const setPage = useCallback((next: number) => {
    setUrlParams({ page: next > 1 ? String(next) : "" });
  }, []);
  const clear = () => {
    setUrlParams(Object.fromEntries([...keys, "search", "page"].map((key) => [key, ""])));
  };
  const isFiltered = search !== "" || keys.some((key) => values[key] !== "" && key !== "sort");

  return { values, search, page, set, setPage, clear, isFiltered };
}
