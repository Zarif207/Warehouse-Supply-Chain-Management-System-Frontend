import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { ApiError } from "@/lib/apiError";
import { loadMock, loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
import {
  scanLookupSchema,
  scanResultSchema,
  type TScanInput,
  type TScanLookup,
  type TScanResult,
} from "../scanner.types";

type TMockProduct = {
  id: string;
  name: string;
  sku: string;
  barcode: string | null;
  tracksBatch: boolean;
};

export async function lookupCode(code: string, signal?: AbortSignal): Promise<TScanLookup> {
  if (env.apiMocks) {
    // The mock finds a product by barcode or SKU; any other code is unknown, like the backend.
    const products = (await loadMockRecords<TMockProduct>("products", { limit: 1000 })).data;
    const wanted = code.trim().toLowerCase();
    const product = products.find(
      (item) => item.barcode?.toLowerCase() === wanted || item.sku.toLowerCase() === wanted,
    );
    if (!product)
      throw new ApiError({ status: 404, code: "NOT_FOUND", message: "Code not found." });
    const found = (await loadMock<TScanLookup>("scans.lookup")).data;
    return {
      ...found,
      product: {
        id: product.id,
        name: product.name,
        sku: product.sku,
        barcode: product.barcode,
        tracksBatch: product.tracksBatch,
      },
    };
  }
  return (
    await apiClient<TScanLookup>("/scans/lookup", {
      query: { code },
      signal,
      schema: scanLookupSchema,
    })
  ).data;
}

export async function sendScans(scans: TScanInput[]): Promise<TScanResult[]> {
  if (env.apiMocks) {
    await loadMockCommand("scans.batch");
    return scans.map((scan) => ({ clientScanId: scan.clientScanId, result: "APPLIED" }));
  }
  const body = scans.map(({ clientScanId, contextType, contextId, code, quantity, scannedAt }) => ({
    clientScanId,
    contextType,
    contextId,
    code,
    quantity,
    scannedAt,
  }));
  return (
    await apiClient<TScanResult[]>("/scans/batch", {
      method: "POST",
      body: { scans: body },
      schema: scanResultSchema.array(),
    })
  ).data;
}
