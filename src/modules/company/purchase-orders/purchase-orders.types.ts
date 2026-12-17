// Status names come from the PRD "Order statuses" table. Every screen uses these names.
export type TPurchaseOrderStatus =
  | "draft"
  | "waiting_for_approval"
  | "approved"
  | "accepted"
  | "declined"
  | "partly_received"
  | "received"
  | "closed"
  | "cancelled";

export type TPurchaseOrderLine = {
  id: string;
  productName: string;
  sku: string;
  ordered: number;
  received: number;
  good: number;
  damaged: number;
  // BDT per piece.
  unitCost: number;
};

export type TPurchaseOrderDelivery = {
  id: string;
  receiptNumber: string;
  receivedAt: string;
  checkedBy: string;
  arrived: number;
  good: number;
  damaged: number;
};

export type TPurchaseOrderActivity = {
  id: string;
  actor: string;
  text: string;
  at: string;
};

export type TPurchaseOrder = {
  id: string;
  number: string;
  supplierName: string;
  supplierEmail: string;
  supplierPhone: string;
  warehouseName: string;
  status: TPurchaseOrderStatus;
  createdBy: string;
  // ISO date (yyyy-mm-dd).
  createdOn: string;
  expectedOn: string;
  // Days past the expected date while goods are still missing.
  lateDays: number;
  approvedBy: string;
  // BDT already paid to the supplier for this order.
  paid: number;
  lines: TPurchaseOrderLine[];
  deliveries: TPurchaseOrderDelivery[];
  activity: TPurchaseOrderActivity[];
};

export type TPurchaseOrderFormValues = {
  supplierName: string;
  warehouseName: string;
  expectedOn: string;
  lines: { productName: string; ordered: number; unitCost: number }[];
};
