// One place where pieces of one product sit: a warehouse, a shelf and (for tracked products) a
// batch. The PRD records stock per product, batch, shelf and warehouse.
export type TStockRow = {
  id: string;
  productId: string;
  warehouseName: string;
  shelf: string;
  // Empty for a product without batch tracking.
  batch: string;
  // ISO date. Empty when the product has no expiry.
  expiry: string;
  // Good pieces on this shelf.
  quantity: number;
};

// Pieces in the quarantine bin of one warehouse. They are not sellable.
export type TQuarantineRow = {
  productId: string;
  warehouseName: string;
  quantity: number;
};

// Names follow the Stock movements design. Every screen uses these names.
export type TMovementType =
  | "received"
  | "to_quarantine"
  | "reserved"
  | "out_for_delivery"
  | "transfer_in"
  | "transfer_out"
  | "count_correction"
  | "shop_return";

export type TMovement = {
  id: string;
  // "2026-12-13T10:42"
  at: string;
  type: TMovementType;
  productId: string;
  batch: string;
  warehouseName: string;
  place: string;
  // Positive adds pieces, negative removes them.
  change: number;
  reference: string;
  // Where the reference opens, as a path after the workspace, or empty.
  referencePath: string;
  by: string;
};
