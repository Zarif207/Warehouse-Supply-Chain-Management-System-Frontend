// Status names come from the PRD "Transfer" table. Every screen uses these names.
export type TTransferStatus =
  "draft" | "in_transit" | "received" | "received_with_difference" | "cancelled";

export type TTransferLine = {
  id: string;
  productName: string;
  sku: string;
  batch: string;
  // Pieces that leave the first warehouse.
  quantity: number;
  // BDT per piece, used to value a difference.
  unitCost: number;
  // Counted at the second warehouse. All zero until the transfer is received.
  good: number;
  damaged: number;
  missing: number;
  // Shelf in the second warehouse that took the good pieces.
  shelf: string;
};

export type TTransfer = {
  id: string;
  number: string;
  fromWarehouse: string;
  toWarehouse: string;
  status: TTransferStatus;
  // A draft the system suggested because a batch will not sell before it expires.
  isSuggested: boolean;
  createdBy: string;
  // Short demo text such as "12 Dec, 17:30". Empty until the goods leave or arrive.
  sentAt: string;
  receivedAt: string;
  receivedBy: string;
  // For example "Truck CT-44".
  vehicle: string;
  lines: TTransferLine[];
};

// Stock that can be transferred: only available goods, never quarantine or goods in transit.
export type TTransferStock = {
  id: string;
  warehouseName: string;
  productName: string;
  sku: string;
  batch: string;
  available: number;
  unitCost: number;
};

export type TTransferFormValues = {
  fromWarehouse: string;
  toWarehouse: string;
  lines: { stockId: string; quantity: number }[];
};

// What staff count at the second warehouse for one line. Numbers stay strings until checked.
export type TReceiveDraft = {
  good: string;
  damaged: string;
  missing: string;
  shelf: string;
};
