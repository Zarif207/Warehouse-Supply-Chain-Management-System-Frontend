"use client";

import { useEffect } from "react";
import { useShops } from "@/modules/company/shops/services/shops.service.hooks";
import { useWarehouses } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import { useProductLookup } from "./services/sales-orders.service.hooks";

// The pick lists of the order form. A select needs every shop, so the paged shop list keeps loading
// until the last page.
export function useSalesOrderOptions() {
  const shopsQuery = useShops({ query: "", dues: "all" });
  const productsQuery = useProductLookup();
  const warehousesQuery = useWarehouses();

  const { hasNextPage, isFetchingNextPage, fetchNextPage } = shopsQuery;
  useEffect(() => {
    if (hasNextPage && !isFetchingNextPage) void fetchNextPage();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  return {
    shops: shopsQuery.data?.pages.flatMap((page) => page.data) ?? [],
    products: productsQuery.data ?? [],
    warehouses: warehousesQuery.data ?? [],
    isPending: shopsQuery.isPending || productsQuery.isPending || warehousesQuery.isPending,
  };
}
