"use client";

import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TNewProductValues, TProductFilters, TProductFormValues } from "../products.types";
import {
  createCategory,
  createProduct,
  getCategories,
  getProduct,
  getProducts,
  setProductActive,
  updateProduct,
} from "./products.service";

function useProductKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useProducts(filters: TProductFilters, enabled = true) {
  const keys = useProductKeys();
  return useInfiniteQuery({
    queryKey: keys.list("products", { ...filters }),
    queryFn: ({ pageParam, signal }) => getProducts({ ...filters, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
    placeholderData: keepPreviousData,
    enabled,
  });
}

export function useProduct(productId: string) {
  const keys = useProductKeys();
  return useQuery({
    queryKey: keys.detail("products", productId),
    queryFn: ({ signal }) => getProduct(productId, signal),
  });
}

export function useCategories() {
  const keys = useProductKeys();
  return useQuery({
    queryKey: keys.list("categories"),
    queryFn: ({ signal }) => getCategories(signal),
    // Categories rarely change; a long stale time avoids a request on every dialog.
    staleTime: 5 * 60_000,
  });
}

function useRefreshProducts() {
  const queryClient = useQueryClient();
  const keys = useProductKeys();
  return () => queryClient.invalidateQueries({ queryKey: [...keys.root, "products"] });
}

export function useCreateProduct() {
  const refresh = useRefreshProducts();
  const queryClient = useQueryClient();
  const keys = useProductKeys();
  return useMutation({
    mutationFn: (values: TNewProductValues) => createProduct(values),
    // A main supplier gains a product, and a category a count.
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [...keys.root, "suppliers"] });
      queryClient.invalidateQueries({ queryKey: keys.list("categories") });
      return refresh();
    },
  });
}

export function useCreateCategory() {
  const queryClient = useQueryClient();
  const keys = useProductKeys();
  return useMutation({
    mutationFn: createCategory,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: keys.list("categories") }),
  });
}

export function useUpdateProduct(productId: string) {
  const refresh = useRefreshProducts();
  return useMutation({
    mutationFn: (values: TProductFormValues) => updateProduct(productId, values),
    onSuccess: refresh,
  });
}

export function useSetProductActive(productId: string) {
  const refresh = useRefreshProducts();
  return useMutation({
    mutationFn: (isActive: boolean) => setProductActive(productId, isActive),
    onSuccess: refresh,
    meta: { showsErrorInPlace: true },
  });
}
