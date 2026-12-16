export type TProductStatus = "active" | "inactive";

export type TProduct = {
  id: string;
  name: string;
  // Barcode or product code. The system gives one when the user leaves it empty.
  code: string;
  // BDT per piece. The selling price already includes VAT.
  buyingPrice: number;
  sellingPrice: number;
  piecesPerCarton: number;
  // Low stock starts below this many pieces.
  reorderPoint: number;
  tracksBatches: boolean;
  // Good pieces across the warehouses the user can see.
  onHand: number;
  // Good pieces promised to open sales orders.
  reserved: number;
  status: TProductStatus;
};

export type TProductFormValues = Omit<TProduct, "id" | "onHand" | "reserved" | "status">;
