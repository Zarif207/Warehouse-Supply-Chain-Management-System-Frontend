// Reasons come from the PRD "When a shop sends goods back" section.
export type TReturnReason = "Damaged" | "Not wanted" | "Wrong product" | "Expired";

// "" means the manager has not decided yet: the piece waits in quarantine.
export type TReturnDecision = "" | "put_back" | "dispose" | "supplier";

export type TShopMoney = "off_due" | "balance";

export type TReturnLine = {
  id: string;
  productName: string;
  batch: string;
  quantity: number;
  reason: TReturnReason;
  decision: TReturnDecision;
  // Shelf the piece goes back to when it is put back.
  shelf: string;
  // BDT per piece the shop was charged, and what the company paid for it.
  sellPrice: number;
  buyPrice: number;
  // A piece that arrived damaged is not owed to the supplier, so it makes no debit note.
  goodWhenReceived: boolean;
};

export type TReturn = {
  id: string;
  number: string;
  shopName: string;
  orderNumber: string;
  // ISO date.
  date: string;
  lines: TReturnLine[];
  shopMoney: TShopMoney;
};

export type TReturnFormValues = {
  shopName: string;
  orderNumber: string;
  productName: string;
  quantity: number;
  reason: TReturnReason;
};

export const returnReasons: TReturnReason[] = ["Damaged", "Not wanted", "Wrong product", "Expired"];
