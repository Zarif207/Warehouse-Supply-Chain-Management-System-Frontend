import { z } from "zod";

// `GET /scans/lookup?code=`, from `mock-data/api/scans.lookup.json`. An unknown code answers 404.
export const scanLookupSchema = z.object({
  kind: z.string(),
  product: z
    .object({
      id: z.string(),
      name: z.string(),
      sku: z.string(),
      barcode: z.string().nullable(),
      tracksBatch: z.boolean(),
    })
    .nullable(),
  batch: z.object({ id: z.string(), batchNumber: z.string() }).nullable(),
  shelf: z.object({ id: z.string(), code: z.string() }).nullable(),
});
export type TScanLookup = z.infer<typeof scanLookupSchema>;

// Receiving and counting can be scanned without internet. Picking never is (PRD, Barcode scanning).
export const scanContextTypes = ["RECEIVING", "STOCK_COUNT"] as const;
export type TScanContextType = (typeof scanContextTypes)[number];

// The body of one scan in `POST /scans/batch`. The `clientScanId` makes a second send harmless.
export type TScanInput = {
  clientScanId: string;
  contextType: TScanContextType;
  contextId: string;
  code: string;
  quantity: number;
  scannedAt: string;
};

// A scan waiting on the phone. `label` is only for the screen; `problem` is set when the server
// answered with something other than applied.
export type TQueuedScan = TScanInput & {
  label: string;
  problem?: string;
};

// Result of one scan in `POST /scans/batch`.
export const scanResultSchema = z.object({
  clientScanId: z.string(),
  result: z.string(),
});
export type TScanResult = z.infer<typeof scanResultSchema>;

// Both answers mean the server has the scan, so the phone can forget it.
export const acceptedScanResults = ["APPLIED", "ALREADY_APPLIED"];
