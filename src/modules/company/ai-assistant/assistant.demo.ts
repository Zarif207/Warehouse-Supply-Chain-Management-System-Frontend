import type { TWorkspaceRole } from "@/modules/company/workspace-shell/workspace-nav";
import type { TAnswer, TAssistantData, TSuggestion } from "./assistant.types";

// DEMO DATA: no backend contract exists for the assistant yet. Replace with a module service and
// hook (see .ai/rules/api.md). Never use it in production. The figures match the reports, shops,
// purchase orders and transfers demo files.

// A manager gets figures of their own warehouse only. Shop dues belong to the whole company, as on
// the Shops and Reports pages. The backend must apply the same rule before the AI sees any data.
export function getDemoAssistant(role: TWorkspaceRole): TAssistantData {
  const isOwner = role === "owner";
  return {
    dataTime: "today, 10:42",
    answers: {
      running_out: isOwner ? runningOutCompany : runningOutDhaka,
      dues,
      expiring: isOwner ? expiringCompany : expiringDhaka,
      late: isOwner ? lateCompany : lateDhaka,
    },
    suggestions,
    documents: [returnPolicy],
    typedLimit: 10,
    typedLeft: 7,
  };
}

const reportsLink = { label: "Check on reports", segment: "reports" };
const expiryLink = { label: "Check on the expiry report", segment: "reports?report=expiring" };
const ordersLink = { label: "Check on purchase orders", segment: "purchase-orders" };

const runningOutCompany: TAnswer = {
  text: "Two products run out within 10 days at the speed they sell now.",
  table: {
    columns: ["Product", "Available", "Days left"],
    rows: [
      ["Soybean oil 5 L", "36", "6"],
      ["Mango juice 1 L", "64", "8"],
    ],
  },
  link: reportsLink,
};

const runningOutDhaka: TAnswer = {
  text: "Two products in Dhaka Main Warehouse run out within 10 days at the speed they sell now.",
  table: {
    columns: ["Product", "Available", "Days left"],
    rows: [
      ["Soybean oil 5 L", "24", "6"],
      ["Mango juice 1 L", "42", "8"],
    ],
  },
  link: reportsLink,
};

const dues: TAnswer = {
  text: "6 shops owe BDT 441,760. Two of them, Star Pharmacy & Store and Happy Corner, are overdue. These three owe the most.",
  table: {
    columns: ["Shop", "Owes"],
    rows: [
      ["City Mart", "BDT 215,000"],
      ["Bismillah Traders", "BDT 118,000"],
      ["Rahman Grocery", "BDT 64,500"],
    ],
  },
  link: { label: "Check on Shops & dues", segment: "customers" },
};

const juiceRow = ["Mango juice 1 L · MJ-2610", "28 Dec", "22", "Chattogram"];
const biscuitRow = ["Cream biscuits 200 g · CB-2612", "8 Jan", "200", "Dhaka"];
const teaRow = ["Green tea 100 bags · GT-2511", "15 Jan", "140", "Dhaka"];
const expiryColumns = ["Product and batch", "Expires", "Pieces", "Warehouse"];

const expiringCompany: TAnswer = {
  text: "Three batches expire within 30 days.",
  table: { columns: expiryColumns, rows: [juiceRow, biscuitRow, teaRow] },
  link: expiryLink,
};

const expiringDhaka: TAnswer = {
  text: "Two batches in Dhaka Main Warehouse expire within 30 days.",
  table: { columns: expiryColumns, rows: [biscuitRow, teaRow] },
  link: expiryLink,
};

const lateColumns = ["Order", "Supplier", "Promised for"];
const po1041 = ["PO-1041", "Steel & Fix Hardware", "12 Dec"];
const po1043 = ["PO-1043", "Fresh Foods Ltd", "15 Dec"];

const lateCompany: TAnswer = {
  text: "Two deliveries from suppliers are late.",
  table: { columns: lateColumns, rows: [po1041, po1043] },
  link: ordersLink,
};

const lateDhaka: TAnswer = {
  text: "One delivery to Dhaka Main Warehouse is late.",
  table: { columns: lateColumns, rows: [po1041] },
  link: ordersLink,
};

const suggestions: TSuggestion[] = [
  {
    id: "sg-oil",
    kind: "Reorder planner",
    title: "Order soybean oil 5 L now",
    reason: "It runs out in about 6 days",
    actionLabel: "Open purchase orders",
    segment: "purchase-orders",
  },
  {
    id: "sg-biscuits",
    kind: "Transfer suggestion",
    title: "Move 100 packets of cream biscuits 200 g to Chattogram",
    reason: "They would expire in Dhaka before they sell",
    actionLabel: "Open transfers",
    segment: "transfers",
  },
];

const returnPolicy = {
  id: "doc-return",
  name: "Return policy.pdf",
  parts: [
    {
      title: "Section 1, Time limit",
      text: "A shop can return goods within 7 days after the delivery.",
    },
    {
      title: "Section 2, Condition",
      text: "Opened packets cannot be returned unless the product inside is damaged.",
    },
    {
      title: "Section 3, Money back",
      text: "The value of returned goods is taken off the amount the shop owes. Cash is not paid back.",
    },
  ],
};
