import type { TTransfer, TTransferLine, TTransferStock } from "./transfers.types";

// DEMO DATA: no backend contract exists for transfers yet. Replace with a module service and hook
// (see .ai/rules/api.md). Never use it in production. Warehouses match the purchase order demo.
export const demoTransferWarehouses = [
  "Dhaka Main Warehouse",
  "Chattogram Warehouse",
  "Sylhet Warehouse",
];

export const demoTransferShelves: Record<string, string[]> = {
  "Dhaka Main Warehouse": ["A-3-12", "A-3-13", "A-5-01"],
  "Chattogram Warehouse": ["C-1-04", "C-1-05", "C-2-02"],
  "Sylhet Warehouse": ["S-1-01", "S-1-02"],
};

export const demoTransferStock: TTransferStock[] = [
  {
    id: "st-1",
    warehouseName: "Dhaka Main Warehouse",
    productName: "Green tea 100 bags",
    sku: "8901234500301",
    batch: "GT-2511",
    available: 140,
    unitCost: 410,
  },
  {
    id: "st-2",
    warehouseName: "Dhaka Main Warehouse",
    productName: "Cream biscuits 200 g",
    sku: "8901234500028",
    batch: "CB-2612",
    available: 200,
    unitCost: 24,
  },
  {
    id: "st-3",
    warehouseName: "Dhaka Main Warehouse",
    productName: "Sugar 1 kg",
    sku: "8901234500011",
    batch: "",
    available: 600,
    unitCost: 118,
  },
  {
    id: "st-4",
    warehouseName: "Dhaka Main Warehouse",
    productName: "Atta 2 kg",
    sku: "8901234500035",
    batch: "AT-2610",
    available: 450,
    unitCost: 295,
  },
  {
    id: "st-5",
    warehouseName: "Chattogram Warehouse",
    productName: "Mango juice 1 L",
    sku: "8901234500042",
    batch: "MJ-2610",
    available: 320,
    unitCost: 62,
  },
  {
    id: "st-6",
    warehouseName: "Chattogram Warehouse",
    productName: "Drinking water 1 L",
    sku: "8901234500059",
    batch: "DW-2611",
    available: 800,
    unitCost: 14,
  },
  {
    id: "st-7",
    warehouseName: "Sylhet Warehouse",
    productName: "Tea leaves 500 g",
    sku: "8901234500110",
    batch: "TL-2609",
    available: 90,
    unitCost: 190,
  },
];

function sent(id: string, stockId: string, quantity: number): TTransferLine {
  const stock = demoTransferStock.find((item) => item.id === stockId);
  return {
    id,
    productName: stock?.productName ?? "",
    sku: stock?.sku ?? "",
    batch: stock?.batch ?? "",
    quantity,
    unitCost: stock?.unitCost ?? 0,
    good: 0,
    damaged: 0,
    missing: 0,
    shelf: "",
  };
}

function counted(line: TTransferLine, good: number, damaged: number, shelf: string): TTransferLine {
  return { ...line, good, damaged, missing: line.quantity - good - damaged, shelf };
}

const dhaka = "Dhaka Main Warehouse";
const chattogram = "Chattogram Warehouse";

export const demoTransfers: TTransfer[] = [
  {
    id: "tr-118",
    number: "TR-118",
    fromWarehouse: dhaka,
    toWarehouse: chattogram,
    status: "draft",
    isSuggested: false,
    createdBy: "Arif K.",
    sentAt: "",
    receivedAt: "",
    receivedBy: "",
    vehicle: "",
    lines: [sent("l-1", "st-1", 20)],
  },
  {
    id: "tr-117",
    number: "TR-117",
    fromWarehouse: dhaka,
    toWarehouse: chattogram,
    status: "received_with_difference",
    isSuggested: false,
    createdBy: "Arif K.",
    sentAt: "12 Dec, 17:30",
    receivedAt: "13 Dec, 09:15",
    receivedBy: "Shila P.",
    vehicle: "Truck CT-44",
    lines: [counted(sent("l-1", "st-1", 20), 19, 0, "C-1-04")],
  },
  {
    id: "tr-116",
    number: "TR-116",
    fromWarehouse: chattogram,
    toWarehouse: dhaka,
    status: "in_transit",
    isSuggested: false,
    createdBy: "Shila P.",
    sentAt: "18 Dec, 14:10",
    receivedAt: "",
    receivedBy: "",
    vehicle: "Truck CT-51",
    lines: [sent("l-1", "st-5", 30)],
  },
  {
    id: "tr-115",
    number: "TR-115",
    fromWarehouse: dhaka,
    toWarehouse: chattogram,
    status: "received",
    isSuggested: false,
    createdBy: "Arif K.",
    sentAt: "5 Dec, 10:00",
    receivedAt: "6 Dec, 08:40",
    receivedBy: "Shila P.",
    vehicle: "Truck CT-44",
    lines: [
      counted(sent("l-1", "st-3", 60), 60, 0, "C-1-05"),
      counted(sent("l-2", "st-4", 60), 60, 0, "C-2-02"),
    ],
  },
  {
    id: "tr-114",
    number: "TR-114",
    fromWarehouse: "Sylhet Warehouse",
    toWarehouse: dhaka,
    status: "cancelled",
    isSuggested: false,
    createdBy: "Nusrat A.",
    sentAt: "",
    receivedAt: "",
    receivedBy: "",
    vehicle: "",
    lines: [sent("l-1", "st-7", 40)],
  },
];

// The system suggests this when a batch will not sell before it expires (PRD "Warehouse transfers").
export const demoTransferSuggestion = {
  stockId: "st-2",
  quantity: 100,
  fromWarehouse: dhaka,
  toWarehouse: chattogram,
  title: "Move 100 packets of biscuits to Chattogram",
  reason:
    "This batch expires in 20 days. Dhaka sells 5 a day, so about 100 will expire on the shelf. Chattogram sells 15 a day and has none.",
};
