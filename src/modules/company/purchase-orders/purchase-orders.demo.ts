import type { TPurchaseOrder } from "./purchase-orders.types";

// DEMO DATA: no backend contract exists for purchase orders yet. Replace with a module service and
// hook (see .ai/rules/api.md). Never use it in production.

// The most a manager may approve alone. The owner sets this in Settings.
export const demoManagerApprovalLimit = 50000;

export const demoWarehouseNames = [
  "Dhaka Main Warehouse",
  "Chattogram Warehouse",
  "Sylhet Warehouse",
];

export const demoSupplierNames = [
  "Fresh Foods Ltd",
  "Sweet Bites Biscuits",
  "Pure Drops Water",
  "Steel & Fix Hardware",
  "Comfort Furniture",
  "BrightLite Electric",
  "Golden Grain Mill",
];

// Buying prices follow the product demo data.
export const demoOrderProducts = [
  { name: "Mango juice 250 ml", sku: "8901234500011", unitCost: 18 },
  { name: "Cream biscuits 100 g", sku: "8901234500028", unitCost: 12 },
  { name: "Drinking water 1 L", sku: "8901234500059", unitCost: 14 },
  { name: "Basmati rice 5 kg", sku: "8901234500073", unitCost: 640 },
  { name: "Orange squash 1 L", sku: "8901234500097", unitCost: 120 },
  { name: "Tea leaves 500 g", sku: "8901234500110", unitCost: 190 },
  { name: "Hex bolts M8 x 40 mm", sku: "SF-1003", unitCost: 95 },
  { name: "LED bulb 9 W", sku: "8901234500066", unitCost: 85 },
];

type TSupplierContact = { email: string; phone: string };

const contacts: Record<string, TSupplierContact> = {
  "Fresh Foods Ltd": { email: "orders@freshfoods.example", phone: "01711000001" },
  "Sweet Bites Biscuits": { email: "sales@sweetbites.example", phone: "01711000002" },
  "Pure Drops Water": { email: "", phone: "01711000003" },
  "Steel & Fix Hardware": { email: "jahid@steelfix.example", phone: "01711000004" },
  "Golden Grain Mill": { email: "orders@goldengrain.example", phone: "01711000007" },
  "BrightLite Electric": { email: "sales@brightlite.example", phone: "01711000006" },
};

function line(
  id: string,
  productName: string,
  ordered: number,
  received: number,
  good: number,
  damaged: number,
) {
  const product = demoOrderProducts.find((item) => item.name === productName);
  return {
    id,
    productName,
    sku: product?.sku ?? "",
    ordered,
    received,
    good,
    damaged,
    unitCost: product?.unitCost ?? 0,
  };
}

type TBaseOrder = Omit<TPurchaseOrder, "supplierEmail" | "supplierPhone">;

const baseOrders: TBaseOrder[] = [
  {
    id: "po-1045",
    number: "PO-1045",
    supplierName: "Fresh Foods Ltd",
    warehouseName: "Dhaka Main Warehouse",
    status: "draft",
    createdBy: "Reorder planner",
    createdOn: "2026-12-16",
    expectedOn: "2026-12-23",
    lateDays: 0,
    approvedBy: "",
    paid: 0,
    lines: [line("l-1", "Orange squash 1 L", 400, 0, 0, 0)],
    deliveries: [],
    activity: [
      { id: "a-1", actor: "Reorder planner", text: "Suggested this draft", at: "16 Dec, 09:12" },
    ],
  },
  {
    id: "po-1044",
    number: "PO-1044",
    supplierName: "Golden Grain Mill",
    warehouseName: "Dhaka Main Warehouse",
    status: "accepted",
    createdBy: "Nusrat A.",
    createdOn: "2026-12-10",
    expectedOn: "2026-12-18",
    lateDays: 0,
    approvedBy: "Demo User",
    paid: 0,
    lines: [
      line("l-1", "Basmati rice 5 kg", 150, 0, 0, 0),
      line("l-2", "Tea leaves 500 g", 80, 0, 0, 0),
      line("l-3", "Cream biscuits 100 g", 600, 0, 0, 0),
    ],
    deliveries: [],
    activity: [
      {
        id: "a-1",
        actor: "Golden Grain Mill",
        text: "Accepted in the portal, delivery 18 Dec",
        at: "11 Dec, 11:32",
      },
      { id: "a-2", actor: "Demo User", text: "Approved the order", at: "10 Dec, 16:05" },
      { id: "a-3", actor: "Nusrat A.", text: "Created the draft", at: "10 Dec, 15:40" },
    ],
  },
  {
    id: "po-1043",
    number: "PO-1043",
    supplierName: "Fresh Foods Ltd",
    warehouseName: "Chattogram Warehouse",
    status: "partly_received",
    createdBy: "Tanvir R.",
    createdOn: "2026-12-05",
    expectedOn: "2026-12-15",
    lateDays: 1,
    approvedBy: "Nusrat A.",
    paid: 0,
    lines: [
      line("l-1", "Mango juice 250 ml", 1200, 1200, 1160, 40),
      line("l-2", "Drinking water 1 L", 800, 200, 200, 0),
    ],
    deliveries: [
      {
        id: "d-1",
        receiptNumber: "GRN-220",
        receivedAt: "12 Dec, 14:10",
        checkedBy: "Shila P.",
        arrived: 1400,
        good: 1360,
        damaged: 40,
      },
    ],
    activity: [
      { id: "a-1", actor: "Shila P.", text: "Received 1,400 pieces", at: "12 Dec, 14:10" },
      {
        id: "a-2",
        actor: "Fresh Foods Ltd",
        text: "Accepted in the portal, delivery 12 and 15 Dec",
        at: "6 Dec, 11:32",
      },
      { id: "a-3", actor: "Nusrat A.", text: "Approved the order", at: "5 Dec, 16:05" },
      { id: "a-4", actor: "Tanvir R.", text: "Created the draft", at: "5 Dec, 15:40" },
    ],
  },
  {
    id: "po-1042",
    number: "PO-1042",
    supplierName: "Pure Drops Water",
    warehouseName: "Dhaka Main Warehouse",
    status: "waiting_for_approval",
    createdBy: "Arif K.",
    createdOn: "2026-12-14",
    expectedOn: "2026-12-21",
    lateDays: 0,
    approvedBy: "",
    paid: 0,
    lines: [line("l-1", "Drinking water 1 L", 6000, 0, 0, 0)],
    deliveries: [],
    activity: [
      { id: "a-1", actor: "Arif K.", text: "Sent the order for approval", at: "14 Dec, 10:20" },
      { id: "a-2", actor: "Arif K.", text: "Created the draft", at: "14 Dec, 10:05" },
    ],
  },
  {
    id: "po-1041",
    number: "PO-1041",
    supplierName: "Steel & Fix Hardware",
    warehouseName: "Dhaka Main Warehouse",
    status: "accepted",
    createdBy: "Nusrat A.",
    createdOn: "2026-12-04",
    expectedOn: "2026-12-12",
    lateDays: 2,
    approvedBy: "Demo User",
    paid: 0,
    lines: [
      line("l-1", "Hex bolts M8 x 40 mm", 300, 0, 0, 0),
      line("l-2", "LED bulb 9 W", 200, 0, 0, 0),
    ],
    deliveries: [],
    activity: [
      {
        id: "a-1",
        actor: "Nusrat A.",
        text: "Recorded the phone answer: accepted, delivery 12 Dec",
        at: "5 Dec, 12:15",
      },
      { id: "a-2", actor: "Demo User", text: "Approved the order", at: "4 Dec, 16:05" },
      { id: "a-3", actor: "Nusrat A.", text: "Created the draft", at: "4 Dec, 15:40" },
    ],
  },
  {
    id: "po-1040",
    number: "PO-1040",
    supplierName: "Sweet Bites Biscuits",
    warehouseName: "Chattogram Warehouse",
    status: "received",
    createdBy: "Tanvir R.",
    createdOn: "2026-12-01",
    expectedOn: "2026-12-11",
    lateDays: 0,
    approvedBy: "Demo User",
    paid: 7200,
    lines: [line("l-1", "Cream biscuits 100 g", 600, 600, 600, 0)],
    deliveries: [
      {
        id: "d-1",
        receiptNumber: "GRN-214",
        receivedAt: "11 Dec, 10:45",
        checkedBy: "Shila P.",
        arrived: 600,
        good: 600,
        damaged: 0,
      },
    ],
    activity: [
      { id: "a-1", actor: "Shila P.", text: "Received 600 pieces", at: "11 Dec, 10:45" },
      { id: "a-2", actor: "Demo User", text: "Approved the order", at: "1 Dec, 16:05" },
    ],
  },
  {
    id: "po-1039",
    number: "PO-1039",
    supplierName: "Golden Grain Mill",
    warehouseName: "Dhaka Main Warehouse",
    status: "received",
    createdBy: "Nusrat A.",
    createdOn: "2026-11-28",
    expectedOn: "2026-12-09",
    lateDays: 0,
    approvedBy: "Demo User",
    paid: 96000,
    lines: [line("l-1", "Basmati rice 5 kg", 150, 150, 150, 0)],
    deliveries: [
      {
        id: "d-1",
        receiptNumber: "GRN-209",
        receivedAt: "9 Dec, 15:30",
        checkedBy: "Shila P.",
        arrived: 150,
        good: 150,
        damaged: 0,
      },
    ],
    activity: [{ id: "a-1", actor: "Shila P.", text: "Received 150 pieces", at: "9 Dec, 15:30" }],
  },
  {
    id: "po-1038",
    number: "PO-1038",
    supplierName: "BrightLite Electric",
    warehouseName: "Sylhet Warehouse",
    status: "approved",
    createdBy: "Arif K.",
    createdOn: "2026-12-15",
    expectedOn: "2026-12-26",
    lateDays: 0,
    approvedBy: "Demo User",
    paid: 0,
    lines: [line("l-1", "LED bulb 9 W", 500, 0, 0, 0)],
    deliveries: [],
    activity: [
      { id: "a-1", actor: "Demo User", text: "Approved the order", at: "15 Dec, 17:02" },
      { id: "a-2", actor: "Arif K.", text: "Created the draft", at: "15 Dec, 16:40" },
    ],
  },
  {
    id: "po-1037",
    number: "PO-1037",
    supplierName: "Pure Drops Water",
    warehouseName: "Dhaka Main Warehouse",
    status: "cancelled",
    createdBy: "Arif K.",
    createdOn: "2026-11-25",
    expectedOn: "2026-12-02",
    lateDays: 0,
    approvedBy: "Demo User",
    paid: 0,
    lines: [line("l-1", "Drinking water 1 L", 2000, 0, 0, 0)],
    deliveries: [],
    activity: [
      {
        id: "a-1",
        actor: "Arif K.",
        text: "Cancelled the order: supplier is out of stock",
        at: "26 Nov, 09:30",
      },
    ],
  },
  {
    id: "po-1036",
    number: "PO-1036",
    supplierName: "Sweet Bites Biscuits",
    warehouseName: "Dhaka Main Warehouse",
    status: "declined",
    createdBy: "Nusrat A.",
    createdOn: "2026-11-22",
    expectedOn: "2026-11-30",
    lateDays: 0,
    approvedBy: "Demo User",
    paid: 0,
    lines: [line("l-1", "Cream biscuits 100 g", 3000, 0, 0, 0)],
    deliveries: [],
    activity: [
      {
        id: "a-1",
        actor: "Sweet Bites Biscuits",
        text: "Declined in the portal: not enough flour this month",
        at: "23 Nov, 11:00",
      },
    ],
  },
];

export const demoPurchaseOrders: TPurchaseOrder[] = baseOrders.map((order) => ({
  ...order,
  supplierEmail: contacts[order.supplierName]?.email ?? "",
  supplierPhone: contacts[order.supplierName]?.phone ?? "",
}));

export function getDemoPurchaseOrder(id: string) {
  return demoPurchaseOrders.find((order) => order.id === id) ?? null;
}
