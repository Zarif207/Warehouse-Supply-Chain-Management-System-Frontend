import type { TWorkspaceRole } from "@/modules/company/workspace-shell/workspace-nav";
import type { TAlert } from "./alerts.types";

// DEMO DATA: no backend contract exists for alerts yet. Replace with a module service and hook
// (see .ai/rules/api.md). Never use it in production. Orders, shops, transfers and stock match the
// other demo files.
const dhaka = "Dhaka Main Warehouse";
const chattogram = "Chattogram Warehouse";

// A manager sees the alerts of their own warehouses. Shop dues belong to the whole company, as on
// the Shops and Reports pages.
export function getDemoAlerts(role: TWorkspaceRole): TAlert[] {
  if (role === "owner") return demoAlerts;
  return demoAlerts.filter(
    (alert) => alert.warehouses.length === 0 || alert.warehouses.includes(dhaka),
  );
}

const demoAlerts: TAlert[] = [
  {
    id: "al-po-1042",
    kind: "approval",
    title: "PO-1042 is waiting for approval",
    detail: "Pure Drops Water · 6,000 bottles of drinking water · BDT 84,000",
    warehouses: [dhaka],
    since: "14 Dec, 10:20",
    actionLabel: "Review order",
    segment: "purchase-orders/po-1042",
  },
  {
    id: "al-so-5540",
    kind: "approval",
    title: "SO-5540 is waiting for confirmation",
    detail: "Bismillah Traders asked for 40 bags of basmati rice and only 28 are available",
    warehouses: [chattogram],
    since: "Today, 08:40",
    actionLabel: "Review order",
    segment: "sales-orders/so-5540",
  },
  {
    id: "al-po-1041",
    kind: "late_delivery",
    title: "PO-1041 has not arrived",
    detail: "Steel & Fix Hardware promised it for 12 Dec",
    warehouses: [dhaka],
    since: "12 Dec",
    actionLabel: "Open order",
    segment: "purchase-orders/po-1041",
  },
  {
    id: "al-po-1043",
    kind: "late_delivery",
    title: "PO-1043 is still missing 600 pieces",
    detail: "Fresh Foods Ltd promised the rest for 15 Dec",
    warehouses: [chattogram],
    since: "15 Dec",
    actionLabel: "Open order",
    segment: "purchase-orders/po-1043",
  },
  {
    id: "al-low-oil",
    kind: "low_stock",
    title: "Soybean oil 5 L runs out in about 6 days",
    detail: "24 pieces left in Dhaka, which sells about 4 a day",
    warehouses: [dhaka],
    since: "Today, 07:00",
    actionLabel: "Order more",
    segment: "purchase-orders",
  },
  {
    id: "al-low-juice",
    kind: "low_stock",
    title: "Mango juice 1 L runs out in about 8 days",
    detail: "42 pieces left in Dhaka, which sells about 5 a day",
    warehouses: [dhaka],
    since: "Today, 07:00",
    actionLabel: "Order more",
    segment: "purchase-orders",
  },
  {
    id: "al-due-c-005",
    kind: "overdue_payment",
    title: "Happy Corner owes BDT 12,000",
    detail: "The oldest bill is 33 days old. The shop has 15 days to pay.",
    warehouses: [],
    since: "18 days overdue",
    actionLabel: "Open shop",
    segment: "customers/c-005",
  },
  {
    id: "al-due-c-008",
    kind: "overdue_payment",
    title: "Star Pharmacy & Store owes BDT 31,000",
    detail: "The oldest bill is 24 days old. The shop has 15 days to pay.",
    warehouses: [],
    since: "9 days overdue",
    actionLabel: "Open shop",
    segment: "customers/c-008",
  },
  {
    id: "al-exp-juice",
    kind: "expiring",
    title: "22 pieces of mango juice 1 L expire on 28 Dec",
    detail: "Batch MJ-2610 in Chattogram",
    warehouses: [chattogram],
    since: "9 days left",
    actionLabel: "Plan a transfer",
    segment: "transfers",
  },
  {
    id: "al-exp-biscuits",
    kind: "expiring",
    title: "200 packets of cream biscuits expire on 8 Jan",
    detail: "Batch CB-2612 in Dhaka, about 100 will not sell there in time",
    warehouses: [dhaka],
    since: "20 days left",
    actionLabel: "Plan a transfer",
    segment: "transfers",
  },
  {
    id: "al-tr-117",
    kind: "transfer_difference",
    title: "TR-117 arrived with 1 piece missing",
    detail: "Green tea 100 bags · Dhaka sent 20, Chattogram counted 19",
    warehouses: [dhaka, chattogram],
    since: "13 Dec, 09:15",
    actionLabel: "Open transfers",
    segment: "transfers",
  },
];
