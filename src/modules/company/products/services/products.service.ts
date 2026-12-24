import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMock, loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import { getStockLevel } from "../product-stock";
import {
  categorySchema,
  productDetailSchema,
  productSchema,
  type TCategory,
  type TProduct,
  type TProductDetail,
  type TProductFilters,
  type TProductFormValues,
} from "../products.types";

const PRODUCTS_PAGE_SIZE = 20;

export type TProductListParams = TProductFilters & { page: number };

// Mock only: the real server filters, so this mirrors the filters of the page.
function matchesFilters(product: TProduct, filters: TProductFilters) {
  const { query, status, stock } = filters;
  if (status === "active" && !product.isActive) return false;
  if (status === "inactive" && product.isActive) return false;
  if (stock === "low" && getStockLevel(product) !== "low") return false;
  if (stock === "out" && getStockLevel(product) !== "out") return false;
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return [product.name, product.sku, product.barcode].some((value) =>
    (value ?? "").toLowerCase().includes(needle),
  );
}

export async function getProducts(
  params: TProductListParams,
  signal?: AbortSignal,
): Promise<TApiResult<TProduct[], TOffsetMeta>> {
  const { page, query, status, stock } = params;
  if (env.apiMocks) {
    return loadMockRecords<TProduct>("products", {
      page,
      limit: PRODUCTS_PAGE_SIZE,
      filter: (product) => matchesFilters(product, { query, status, stock }),
    });
  }
  return apiClient<TProduct[], TOffsetMeta>("/products", {
    query: {
      page,
      limit: PRODUCTS_PAGE_SIZE,
      search: query.trim() || undefined,
      status: status === "active" ? undefined : status,
      stock: stock === "all" ? undefined : stock,
    },
    signal,
    schema: z.array(productSchema),
  });
}

export async function getProduct(productId: string, signal?: AbortSignal): Promise<TProductDetail> {
  if (env.apiMocks) return (await loadMock<TProductDetail>("products.detail")).data;
  return (
    await apiClient<TProductDetail>(`/products/${productId}`, {
      signal,
      schema: productDetailSchema,
    })
  ).data;
}

export async function getCategories(signal?: AbortSignal): Promise<TCategory[]> {
  if (env.apiMocks) return (await loadMock<TCategory[]>("categories")).data;
  return (await apiClient<TCategory[]>("/categories", { signal, schema: z.array(categorySchema) }))
    .data;
}

// Empty optional values are sent as null so a cleared field really clears it.
function toBody(values: TProductFormValues) {
  return {
    name: values.name,
    barcode: values.barcode || null,
    categoryId: values.categoryId || null,
    mainSupplierId: values.mainSupplierId || null,
    cartonSize: values.cartonSize,
    buyingPrice: values.buyingPrice,
    sellingPrice: values.sellingPrice,
    tracksBatch: values.tracksBatch,
    reorderPoint: values.reorderPoint,
  };
}

export async function createProduct(values: TProductFormValues): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("products.create");
    return;
  }
  // An empty `sku` asks the server to make one.
  await apiClient("/products", { method: "POST", body: { ...toBody(values), sku: values.sku } });
}

// The SKU is fixed once the product exists, so it is not sent on update.
export async function updateProduct(productId: string, values: TProductFormValues): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("products.update");
    return;
  }
  await apiClient(`/products/${productId}`, { method: "PATCH", body: toBody(values) });
}

// `confirmStock` tells the server the owner saw the warning about stock still on hand.
export async function deactivateProduct(productId: string): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("products.deactivate");
    return;
  }
  await apiClient(`/products/${productId}/deactivate`, {
    method: "POST",
    body: { confirmStock: true },
  });
}

export async function reactivateProduct(productId: string): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("products.reactivate");
    return;
  }
  await apiClient(`/products/${productId}/reactivate`, { method: "POST" });
}
