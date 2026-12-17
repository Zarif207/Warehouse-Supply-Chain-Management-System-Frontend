// How an arrival shows in the queue: at the dock now, expected later today, or past its date.
export type TArrivalTone = "at_dock" | "expected" | "late";

export type TArrivalLine = {
  id: string;
  productName: string;
  sku: string;
  // Pieces the order still expects. Staff cannot receive more than this.
  expected: number;
  // BDT per piece, from the purchase order.
  unitCost: number;
  // Products with batch tracking need a batch number and an expiry date.
  tracksBatches: boolean;
  // Shelves in the receiving warehouse that can take good pieces.
  shelves: string[];
};

export type TArrival = {
  id: string;
  poNumber: string;
  supplierName: string;
  warehouseName: string;
  tone: TArrivalTone;
  // Short text for the queue card, for example "At dock 2 · since 10:05".
  note: string;
  lines: TArrivalLine[];
};

// What staff type for one product. Numbers stay strings until they are checked.
export type TLineDraft = {
  good: string;
  damaged: string;
  batch: string;
  // ISO date (yyyy-mm-dd).
  expiry: string;
  shelf: string;
};

export type TLineErrors = Partial<Record<keyof TLineDraft, string>>;

export type TReceiptSummary = {
  good: number;
  damaged: number;
  // Pieces the order still expects after this receipt.
  stillExpected: number;
  // BDT owed to the supplier for the good pieces of this receipt.
  owed: number;
};
