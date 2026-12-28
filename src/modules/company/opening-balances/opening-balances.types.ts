import { z } from "zod";
import { moneySchema } from "@/types/api/common";

// Only the fields of `GET /products`, `/shops` and `/suppliers` that this screen reads.
export const openingProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  cartonSize: z.number(),
  // BDT per piece. The server does not send it to every role.
  buyingPrice: moneySchema.nullish(),
  tracksBatch: z.boolean(),
});

export const openingPartySchema = z.object({ id: z.string(), name: z.string() });

// `POST /opening-balances`
export const openingResultSchema = z.object({
  goodsLines: z.number(),
  pieces: z.number(),
  shopsUpdated: z.number(),
  suppliersUpdated: z.number(),
});
export type TOpeningResult = z.infer<typeof openingResultSchema>;

export type TOpeningProduct = {
  id: string;
  name: string;
  piecesPerCarton: number;
  // Decimal string per piece, or "" when the server did not send one.
  buyingPrice: string;
  tracksBatches: boolean;
};

export type TOpeningShelf = { id: string; code: string };

export type TOpeningWarehouse = { id: string; name: string; shelves: TOpeningShelf[] };

export type TOpeningParty = { id: string; name: string };

// A draft can still be removed. "opening" is saved for good.
export type TEntryState = "draft" | "opening";

export type TOpeningGoods = {
  id: string;
  state: TEntryState;
  productId: string;
  productName: string;
  warehouseName: string;
  shelfId: string;
  // The shelf code, for the list.
  shelf: string;
  // Both are empty when the product does not use batches.
  batch: string;
  expiresOn: string;
  // Pieces, also when the user counted cartons.
  quantity: number;
  // BDT per piece, a decimal string such as "18.00".
  buyingPrice: string;
};

export type TOpeningDue = {
  id: string;
  state: TEntryState;
  partyId: string;
  partyName: string;
  // BDT, a decimal string such as "5000.00".
  amount: string;
};

export type TOpeningData = {
  // ISO date. It decides which goods have already expired.
  today: string;
  products: TOpeningProduct[];
  warehouses: TOpeningWarehouse[];
  shops: TOpeningParty[];
  suppliers: TOpeningParty[];
};

// What one press of "Save as Opening" sends: the entries that are not saved yet.
export type TOpeningDrafts = {
  goods: TOpeningGoods[];
  shopDues: TOpeningDue[];
  supplierDues: TOpeningDue[];
};

// The body of `POST /opening-balances`. Money is always a decimal string.
export type TOpeningRequest = {
  goods: {
    productId: string;
    shelfId: string;
    // Both only for a product that uses batches.
    batchNumber?: string;
    expiryDate?: string;
    quantity: number;
    unitBuyingPrice: string;
  }[];
  shopDues: { shopId: string; amount: string }[];
  supplierDues: { supplierId: string; amount: string }[];
};

// What the confirm dialog does when the one request ends.
export type TSaveCallbacks = {
  onSuccess: (result: TOpeningResult) => void;
  onError: (error: Error) => void;
};

export type TGoodsDraft = {
  productId: string;
  warehouseId: string;
  shelfId: string;
  batch: string;
  expiresOn: string;
  quantity: string;
  unit: "pieces" | "cartons";
  buyingPrice: string;
};

export type TDueDraft = { partyId: string; amount: string };

export type TFormErrors<TDraft> = Partial<Record<keyof TDraft, string>>;
