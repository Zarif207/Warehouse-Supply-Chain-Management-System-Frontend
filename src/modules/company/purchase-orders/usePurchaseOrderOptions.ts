"use client";

import { useEffect } from "react";
import { useProducts } from "@/modules/company/products/services/products.service.hooks";
import { useSuppliers } from "@/modules/company/suppliers/services/suppliers.service.hooks";
import { useWarehouses } from "@/modules/company/warehouses/services/warehouses.service.hooks";

// The three pick lists of the order form. A select needs every option, so each paged list keeps
// loading until the last page.
export function usePurchaseOrderOptions() {
  const suppliersQuery = useSuppliers({ query: "", access: "all", owing: "all" });
  const productsQuery = useProducts({ query: "", status: "active", stock: "all" });
  const warehousesQuery = useWarehouses();

  const { hasNextPage: moreSuppliers, isFetchingNextPage: fetchingSuppliers } = suppliersQuery;
  const { hasNextPage: moreProducts, isFetchingNextPage: fetchingProducts } = productsQuery;
  const { fetchNextPage: fetchSuppliers } = suppliersQuery;
  const { fetchNextPage: fetchProducts } = productsQuery;

  useEffect(() => {
    if (moreSuppliers && !fetchingSuppliers) void fetchSuppliers();
  }, [moreSuppliers, fetchingSuppliers, fetchSuppliers]);
  useEffect(() => {
    if (moreProducts && !fetchingProducts) void fetchProducts();
  }, [moreProducts, fetchingProducts, fetchProducts]);

  return {
    suppliers: suppliersQuery.data?.pages.flatMap((page) => page.data) ?? [],
    products: productsQuery.data?.pages.flatMap((page) => page.data) ?? [],
    warehouses: warehousesQuery.data ?? [],
    isPending: suppliersQuery.isPending || productsQuery.isPending || warehousesQuery.isPending,
  };
}
