// Status names come from the PRD "Order statuses" table. Every screen uses these names.
export type TSalesOrderStatus =
  | "pending"
  | "confirmed"
  | "picking"
  | "packed"
  | "out_for_delivery"
  | "delivered"
  | "partly_delivered"
  | "delivery_failed"
  | "returned"
  | "cancelled";

// "next" is the line staff pick now; "waiting" lines come after it.
export type TPickStatus = "none" | "waiting" | "next" | "picked";

export type TSalesOrderLine = {
  id: string;
  productName: string;
  sku: string;
  quantity: number;
  // BDT per piece, taken from the product. Only a manager or the owner can change it on an order.
  unitPrice: number;
  // Pieces that can still be sold right now. A Pending order does not reserve them.
  available: number;
  // Shelf and batch the pieces are reserved from, empty before the order is confirmed.
  reservedFrom: string;
  pickStatus: TPickStatus;
};

export type TSalesOrderActivity = {
  id: string;
  actor: string;
  text: string;
  at: string;
};

export type TSalesOrder = {
  id: string;
  number: string;
  shopName: string;
  shopAddress: string;
  shopContact: string;
  shopEmail: string;
  // BDT the shop still owes, and the most it may owe, from the shop record.
  shopDue: number;
  creditLimit: number;
  warehouseName: string;
  status: TSalesOrderStatus;
  // The sales rep who entered the order, or "" when a manager entered it after a phone call.
  salesRep: string;
  enteredBy: string;
  confirmedBy: string;
  // Time of day text for the demo, for example "09:05".
  enteredAt: string;
  // "Today", "Overdue", or a short note such as "On the way".
  dueLabel: string;
  isOverdue: boolean;
  isPaid: boolean;
  // Staff member who delivers the order, or "" when nobody is assigned yet.
  assignedTo: string;
  lines: TSalesOrderLine[];
  activity: TSalesOrderActivity[];
};

export type TSalesOrderFormValues = {
  shopName: string;
  warehouseName: string;
  lines: { productName: string; quantity: number; unitPrice: number }[];
};
