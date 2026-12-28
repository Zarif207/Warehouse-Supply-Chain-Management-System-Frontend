import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMock, loadMockCommand } from "@/lib/mockAdapter";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import {
  categorySchema,
  productDetailSchema,
  productSchema,
  type TCategory,
  type TNewProductValues,
  type TProduct,
  type TProductDetail,
  type TProductFilters,
  type TProductFormValues,
} from "../products.types";

const PRODUCTS_PAGE_SIZE = 30;

export type TProductListParams = TProductFilters & { page: number };

export async function getProducts(
  params: TProductListParams,
  signal?: AbortSignal,
): Promise<TApiResult<TProduct[], TOffsetMeta>> {
  const { page, query, status, stock } = params;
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
  return (await apiClient<TCategory[]>("/categories", { signal, schema: z.array(categorySchema) }))
    .data;
}

export async function createCategory(name: string): Promise<TCategory> {
  // The answer of a new category has no product count yet.
  return (
    await apiClient<TCategory>("/categories", {
      method: "POST",
      body: { name },
      schema: categorySchema.partial({ productCount: true }).transform((category) => ({
        ...category,
        productCount: category.productCount ?? 0,
      })),
    })
  ).data;
}

// A field left empty is not sent, so the server keeps its own default.
export async function createProduct(values: TNewProductValues): Promise<TProduct> {
  return (
    await apiClient<TProduct>("/products", {
      method: "POST",
      body: {
        name: values.name.trim(),
        sku: values.sku.trim() || undefined,
        barcode: values.barcode.trim() || undefined,
        categoryId: values.categoryId || undefined,
        mainSupplierId: values.mainSupplierId || undefined,
        cartonSize: Number(values.cartonSize),
        buyingPrice: values.buyingPrice.trim(),
        sellingPrice: values.sellingPrice.trim(),
        tracksBatch: values.tracksBatch,
        reorderPoint: Number(values.reorderPoint),
      },
      schema: productSchema,
    })
  ).data;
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

// The SKU is fixed once the product exists, so it is not sent on update.
export async function updateProduct(productId: string, values: TProductFormValues): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("products.update");
    return;
  }
  await apiClient(`/products/${productId}`, { method: "PATCH", body: toBody(values) });
}

// Only the owner may do this. An inactive product leaves new orders; old records stay.
export async function setProductActive(productId: string, isActive: boolean): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("products.update");
    return;
  }
  await apiClient(`/products/${productId}`, { method: "PATCH", body: { isActive } });
}
