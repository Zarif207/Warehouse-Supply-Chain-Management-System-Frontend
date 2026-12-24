export type TOpeningTab = "goods" | "shops" | "suppliers";

export type TOpeningProduct = {
  id: string;
  name: string;
  piecesPerCarton: number;
  buyingPrice: number;
  tracksBatches: boolean;
};

export type TOpeningWarehouse = { id: string; name: string; shelves: string[] };

export type TOpeningParty = { id: string; name: string };

// A draft can still be removed. "opening" is saved for good.
export type TEntryState = "draft" | "opening";

export type TOpeningGoods = {
  id: string;
  state: TEntryState;
  productId: string;
  productName: string;
  warehouseName: string;
  shelf: string;
  // Both are empty when the product does not use batches.
  batch: string;
  expiresOn: string;
  // Pieces, also when the user counted cartons.
  quantity: number;
  // BDT per piece.
  buyingPrice: number;
};

export type TOpeningDue = {
  id: string;
  state: TEntryState;
  partyId: string;
  partyName: string;
  amount: number;
};

export type TOpeningData = {
  // ISO date. It decides which goods have already expired.
  today: string;
  products: TOpeningProduct[];
  warehouses: TOpeningWarehouse[];
  shops: TOpeningParty[];
  suppliers: TOpeningParty[];
};

export type TGoodsDraft = {
  productId: string;
  warehouseId: string;
  shelf: string;
  batch: string;
  expiresOn: string;
  quantity: string;
  unit: "pieces" | "cartons";
  buyingPrice: string;
};

export type TDueDraft = { partyId: string; amount: string };

export type TFormErrors<TDraft> = Partial<Record<keyof TDraft, string>>;
