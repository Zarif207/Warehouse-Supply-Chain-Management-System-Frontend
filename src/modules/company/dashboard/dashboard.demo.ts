import type { TWorkspaceRole } from "@/modules/company/workspace-shell/workspace-nav";
import type { TDashboardData, TManagementDashboard } from "./dashboard.types";

// DEMO DATA: no backend contract exists for the dashboard yet. Replace this function with a
// module service and hook (see .ai/rules/api.md) when the contract is confirmed. Never use it in production.
// Layout and sample content follow docs/design Main.
export function getDemoDashboard(role: TWorkspaceRole): TDashboardData {
  if (role === "staff") return demoStaffDashboard;
  // A manager sees only the warehouses they manage; the owner sees the whole company.
  return role === "owner"
    ? demoManagement
    : { ...demoManagement, space: demoManagement.space.slice(0, 2) };
}

const demoManagement: TManagementDashboard = {
  variant: "management",
  stats: [
    {
      id: "stock-value",
      label: "Stock value",
      value: 4860000,
      unit: "bdt",
      hint: "▲ 3.2% vs last week",
      segment: "inventory",
    },
    {
      id: "available",
      label: "Available to sell",
      value: 12480,
      unit: "count",
      hint: "13,215 on hand · 735 reserved",
      segment: "inventory",
    },
    {
      id: "to-ship",
      label: "Orders to ship today",
      value: 38,
      unit: "count",
      hint: "6 overdue",
      segment: "sales-orders",
      isProblem: true,
    },
    {
      id: "low-stock",
      label: "Low stock items",
      value: 7,
      unit: "count",
      hint: "2 run out this week",
      segment: "inventory",
      isProblem: true,
    },
  ],
  suggestions: [
    {
      id: "s-stockout",
      kind: "stockout",
      label: "Stockout risk",
      title: "Mango juice 1L runs out on day 8",
      detail:
        "Sunline Beverages needs 10 days to deliver. The reorder planner suggests ordering now.",
      actionLabel: "Review purchase orders",
      segment: "purchase-orders",
    },
    {
      id: "s-transfer",
      kind: "transfer",
      label: "Transfer suggestion",
      title: "Move 100 packets of biscuits to North depot",
      detail:
        "They expire in 20 days and Main warehouse sells only 5 a day. North depot sells 15 a day.",
      actionLabel: "Open transfers",
      segment: "transfers",
    },
    {
      id: "s-expiry",
      kind: "expiry",
      label: "Expiring soon",
      title: "71 bottles of mango juice expire on 20 Dec",
      detail: "Batch MJ-2408 on shelf A-3-10. It expires first, so it ships first.",
      actionLabel: "Open inventory",
      segment: "inventory",
    },
  ],
  stockFlow: [
    { label: "30 Nov", received: 40, shipped: 52 },
    { label: "1 Dec", received: 62, shipped: 48 },
    { label: "2 Dec", received: 35, shipped: 60 },
    { label: "3 Dec", received: 70, shipped: 55 },
    { label: "4 Dec", received: 28, shipped: 44 },
    { label: "5 Dec", received: 55, shipped: 66 },
    { label: "6 Dec", received: 80, shipped: 58 },
    { label: "7 Dec", received: 30, shipped: 42 },
    { label: "8 Dec", received: 66, shipped: 71 },
    { label: "9 Dec", received: 48, shipped: 52 },
    { label: "10 Dec", received: 90, shipped: 63 },
    { label: "11 Dec", received: 44, shipped: 57 },
    { label: "12 Dec", received: 58, shipped: 69 },
    { label: "13 Dec", received: 96, shipped: 60 },
  ],
  approvals: [
    {
      id: "a-po",
      kind: "Purchase order · PO-1042",
      title: "Sunline Beverages · 100 cases · BDT 62,000",
      detail: "",
      segment: "purchase-orders",
    },
    {
      id: "a-count",
      kind: "Count correction · Shelf A-3-12",
      title: "Mango juice 1L: 1 less · Reason: damaged",
      detail: "",
      segment: "stock-adjustments",
    },
    {
      id: "a-so",
      kind: "Sales order · SO-5541 · over credit limit",
      title: "Agrabad Superstore · BDT 50,100 · due would pass BDT 60,000",
      detail: "",
      segment: "sales-orders",
    },
  ],
  space: [
    {
      id: "w-main",
      name: "Main warehouse",
      value: "78%",
      share: 78,
      detail: "412 of 528 shelves in use",
      tone: "normal",
    },
    {
      id: "w-north",
      name: "North depot",
      value: "54%",
      share: 54,
      detail: "194 of 360 shelves in use",
      tone: "normal",
    },
    {
      id: "w-quarantine",
      name: "Quarantine (damaged)",
      value: "18 units",
      share: 18,
      detail: "Waiting for a manager to decide",
      tone: "attention",
    },
  ],
  movements: [
    {
      id: "m1",
      time: "10:42",
      type: "Received",
      product: "Mango juice 1L",
      shelf: "A-3-12",
      change: 96,
      by: "Rafi H.",
    },
    {
      id: "m2",
      time: "10:40",
      type: "Quarantine",
      product: "Mango juice 1L",
      shelf: "Q-01",
      change: 4,
      by: "Rafi H.",
    },
    {
      id: "m3",
      time: "09:58",
      type: "Out for delivery",
      product: "Rice 5kg",
      shelf: "B-2-31",
      change: -60,
      by: "Mitu S.",
    },
    {
      id: "m4",
      time: "09:15",
      type: "Transfer in",
      product: "Green tea 100 bags",
      shelf: "A-1-04",
      change: 19,
      by: "Arif K.",
    },
  ],
};

const demoStaffDashboard: TDashboardData = {
  variant: "staff",
  tasks: [
    {
      id: "receive",
      label: "Goods to receive",
      count: 3,
      hint: "Deliveries arriving today",
      segment: "receiving",
    },
    { id: "pick", label: "Orders to pick", count: 8, hint: "Assigned to you", segment: "picking" },
    {
      id: "deliver",
      label: "Deliveries to make",
      count: 4,
      hint: "Ready to leave",
      segment: "dispatch",
    },
    {
      id: "count",
      label: "Shelves to count",
      count: 6,
      hint: "Due in Aisle A",
      segment: "stock-adjustments",
    },
  ],
  upNext: [
    {
      id: "n1",
      title: "Pick order SO-2291",
      meta: "Shop: Karim Store, 14 items",
      segment: "picking",
    },
    {
      id: "n2",
      title: "Receive PO-1038 from Ridgeway Supply",
      meta: "Expected 11:00, dock 2",
      segment: "receiving",
    },
    {
      id: "n3",
      title: "Deliver order SO-2284",
      meta: "Shop: Noor Mart, collect payment",
      segment: "dispatch",
    },
  ],
};
