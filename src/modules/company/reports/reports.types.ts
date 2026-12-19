export type TReportWarehouse = { id: string; name: string };

// At buying price, without quarantine.
export type TStockValueRow = {
  warehouseId: string;
  category: string;
  pieces: number;
  value: number;
};

export type TShopDueRow = {
  id: string;
  shop: string;
  area: string;
  due: number;
  paymentDays: number;
  // Age of the oldest unpaid order, in days.
  oldestUnpaidDays: number;
};

export type TExpiringRow = {
  id: string;
  warehouseId: string;
  product: string;
  batch: string;
  // ISO date.
  expiresOn: string;
  pieces: number;
  value: number;
};

export type TSupplierPayableRow = {
  id: string;
  supplier: string;
  // Goods received x price, before debit notes.
  received: number;
  debitNotes: number;
  paid: number;
};

export type TTransferDifferenceRow = {
  id: string;
  number: string;
  // ISO date.
  receivedOn: string;
  fromWarehouseId: string;
  toWarehouseId: string;
  product: string;
  missing: number;
  damaged: number;
  value: number;
};

export type TLossRow = {
  id: string;
  // ISO date.
  date: string;
  warehouseId: string;
  product: string;
  kind: "disposed" | "count_correction";
  pieces: number;
  value: number;
  reason: string;
  recordedBy: string;
  approvedBy: string;
};

export type TMonthRow = {
  // Short name such as "Jul".
  month: string;
  warehouseId: string;
  sales: number;
  stockValue: number;
};

export type TProductSalesRow = {
  product: string;
  units: number;
  revenue: number;
  // Buying price of the sold units.
  cost: number;
  daysOfStockLeft: number;
};

export type TReportPeriod = "30" | "90" | "180";

export type TReportsData = {
  // ISO date the figures were read.
  asOf: string;
  warehouses: TReportWarehouse[];
  expiringSoonDays: number;
  stockValue: TStockValueRow[];
  shopDues: TShopDueRow[];
  expiring: TExpiringRow[];
  supplierPayables: TSupplierPayableRow[];
  transferDifferences: TTransferDifferenceRow[];
  losses: TLossRow[];
  months: TMonthRow[];
  topSellers: Record<TReportPeriod, TProductSalesRow[]>;
};
