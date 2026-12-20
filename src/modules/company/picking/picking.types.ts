export type TPickStatus = "todo" | "picked" | "missing";

export type TPickOrderShare = {
  orderNumber: string;
  shopName: string;
  quantity: number;
};

export type TPickItem = {
  id: string;
  shelf: string;
  productName: string;
  sku: string;
  batch: string;
  quantity: number;
  orders: TPickOrderShare[];
  status: TPickStatus;
  // Set when the manager moved the stock to another shelf after a missing-item report.
  notice?: string;
};

export type TPackLine = {
  id: string;
  productName: string;
  sku: string;
  quantity: number;
  scanned: number;
};

export type TPackOrder = {
  id: string;
  number: string;
  shopName: string;
  area: string;
  assignedTo: string;
  lines: TPackLine[];
};

export type TBoxType = "Small carton" | "Large carton" | "Pallet";
