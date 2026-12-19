// Good pieces that arrived and wait at the dock. They are not available to sell until staff put
// them on a shelf (PRD "Receiving and quality check").
export type TPutawayTask = {
  id: string;
  receiptNumber: string;
  poNumber: string;
  warehouseName: string;
  productName: string;
  sku: string;
  // Pieces still waiting at the dock.
  quantity: number;
  batch: string;
  // ISO date. Empty for a product without batch tracking.
  expiry: string;
  // Shelves in the warehouse that can take these pieces. The first one is the suggestion.
  shelves: string[];
};

export type TPutawayRecord = {
  id: string;
  receiptNumber: string;
  productName: string;
  quantity: number;
  // A shelf code, or the quarantine bin for pieces that cannot be sold.
  place: string;
  isQuarantine: boolean;
  by: string;
  at: string;
};

export type TPutawayDraft = {
  quantity: string;
  place: string;
};
