import type { TWorkspaceRole } from "@/modules/company/workspace-shell/workspace-nav";
import type {
  TDashboardAlert,
  TDashboardData,
  TDashboardStat,
  TWarehouseRow,
} from "./dashboard.types";

// DEMO DATA: no backend contract exists for the dashboard yet. Replace this function with a
// module service and hook (see .ai/rules/api.md) when the contract is confirmed. Never use it in production.
export function getDemoDashboard(role: TWorkspaceRole): TDashboardData {
  if (role === "staff") return demoStaffDashboard;

  const isOwner = role === "owner";
  return {
    variant: "management",
    scope: isOwner ? "company" : "warehouses",
    stats: isOwner ? ownerStats : managerStats,
    alerts,
    warehouses: isOwner ? warehouses : warehouses.slice(0, 2),
  };
}

const sharedStats: TDashboardStat[] = [
  {
    id: "stock-value",
    label: "Stock value",
    value: 4820000,
    unit: "bdt",
    hint: "Good stock at the buying price",
    segment: "inventory",
  },
  {
    id: "low-stock",
    label: "Low stock",
    value: 12,
    unit: "count",
    hint: "Products below the reorder point",
    segment: "inventory",
    isProblem: true,
  },
  {
    id: "expiring",
    label: "Expiring soon",
    value: 5,
    unit: "count",
    hint: "Batches expiring within 30 days",
    segment: "inventory",
    isProblem: true,
  },
  {
    id: "late-deliveries",
    label: "Late deliveries",
    value: 3,
    unit: "count",
    hint: "Purchase orders past the promised date",
    segment: "purchase-orders",
    isProblem: true,
  },
  {
    id: "shop-dues",
    label: "Total shop dues",
    value: 936000,
    unit: "bdt",
    hint: "Money shops still owe",
    segment: "customers",
  },
  {
    id: "overdue-shops",
    label: "Overdue shops",
    value: 7,
    unit: "count",
    hint: "Shops past their payment date",
    segment: "customers",
    isProblem: true,
  },
  {
    id: "damage-losses",
    label: "Damage losses",
    value: 41500,
    unit: "bdt",
    hint: "Damaged goods this month",
    segment: "stock-adjustments",
  },
];

const ownerStats: TDashboardStat[] = [
  sharedStats[0],
  {
    id: "waiting-approval",
    label: "Waiting for approval",
    value: 4,
    unit: "count",
    hint: "Purchase orders to approve",
    segment: "purchase-orders",
  },
  ...sharedStats.slice(1),
];

const managerStats: TDashboardStat[] = [
  sharedStats[0],
  {
    id: "waiting-confirmation",
    label: "Waiting for confirmation",
    value: 6,
    unit: "count",
    hint: "Sales orders to confirm",
    segment: "sales-orders",
  },
  ...sharedStats.slice(1),
];

const alerts: TDashboardAlert[] = [
  {
    id: "alert-late-po",
    severity: "critical",
    title: "Purchase order PO-1042 is 4 days late",
    detail: "Ridgeway Supply promised delivery on 11 Dec",
    segment: "purchase-orders",
  },
  {
    id: "alert-overdue",
    severity: "critical",
    title: "Rahman Traders is 12 days overdue",
    detail: "BDT 84,000 due, above the credit limit",
    segment: "customers",
  },
  {
    id: "alert-low",
    severity: "warning",
    title: "Hex bolts M8 are below the reorder point",
    detail: "38 boxes on hand, reorder at 50",
    segment: "inventory",
  },
  {
    id: "alert-expiry",
    severity: "warning",
    title: "Batch B-2207 expires in 9 days",
    detail: "120 units in Main warehouse",
    segment: "inventory",
  },
  {
    id: "alert-transfer",
    severity: "info",
    title: "Transfer TR-318 arrived with a difference",
    detail: "2 units short, waiting for a decision",
    segment: "transfers",
  },
];

const warehouses: TWarehouseRow[] = [
  { id: "w-main", name: "Main warehouse", stockValue: 2860000, lowStockItems: 7, ordersToday: 18 },
  { id: "w-north", name: "North depot", stockValue: 1240000, lowStockItems: 3, ordersToday: 9 },
  { id: "w-cold", name: "Cold store", stockValue: 720000, lowStockItems: 2, ordersToday: 4 },
];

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
