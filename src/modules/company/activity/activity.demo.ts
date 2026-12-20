import type { TWorkspaceRole } from "@/modules/company/workspace-shell/workspace-nav";
import type { TActivityEntry } from "./activity.types";

// DEMO DATA: no backend contract exists for the activity page yet. Replace with a module service
// and hook (see .ai/rules/api.md). Never use it in production. People and warehouses match the
// employees demo; orders and transfers match their own demo files.
export const demoToday = "2026-12-19";

const dhaka = "Dhaka Main Warehouse";
const chattogram = "Chattogram Warehouse";
const sylhet = "Sylhet Warehouse";

// A manager sees only their own warehouses, so company-wide changes such as permissions are left
// out too. The backend must apply the same rule.
export function getDemoActivity(role: TWorkspaceRole): TActivityEntry[] {
  if (role === "owner") return demoActivity;
  return demoActivity.filter((item) => item.warehouseName === dhaka);
}

type TWho = [personName: string, personRole: string];

const owner: TWho = ["Demo User", "Owner"];
const imran: TWho = ["Imran Hossain", "Manager"];
const salma: TWho = ["Salma Begum", "Manager"];
const tanvir: TWho = ["Tanvir Alam", "Manager"];
const nasir: TWho = ["Nasir Uddin", "Staff · SR"];
const farhana: TWho = ["Farhana Akter", "Staff"];
const jewel: TWho = ["Jewel Rana", "Staff · SR"];

const demoActivity: TActivityEntry[] = [
  entry(
    "2026-12-19T11:12",
    imran,
    dhaka,
    "Blocked a batch",
    "Cream biscuits · CB-2609 · Reason: broken seals",
  ),
  entry("2026-12-19T11:04", imran, dhaka, "Recorded a payment", "City Mart · BDT 5,000 · bKash"),
  entry(
    "2026-12-19T10:51",
    farhana,
    dhaka,
    "Entered a wrong delivery code",
    "SO-5527 · 2 of 5 tries used",
  ),
  entry(
    "2026-12-19T10:05",
    farhana,
    dhaka,
    "Finished a stock count",
    "Shelf A-3-12 · 1 difference · waiting for approval",
  ),
  entry(
    "2026-12-19T09:40",
    owner,
    "",
    "Made an employee inactive",
    "Mamun Hasan · 2 open tasks returned to the manager",
  ),
  entry(
    "2026-12-19T09:20",
    imran,
    dhaka,
    "Confirmed a sales order",
    "SO-5531 · City Mart · 200 pieces reserved",
  ),
  entry("2026-12-19T09:05", nasir, dhaka, "Entered a sales order", "SO-5531 · City Mart · Pending"),
  entry("2026-12-19T08:58", owner, "", "Changed a permission", "Nasir Uddin can now add shops"),
  entry(
    "2026-12-19T08:55",
    tanvir,
    sylhet,
    "Entered a sales order",
    "SO-5538 · Star Pharmacy & Store · Pending",
  ),
  entry(
    "2026-12-19T08:40",
    jewel,
    chattogram,
    "Entered a sales order",
    "SO-5540 · Bismillah Traders · Pending",
  ),
  entry(
    "2026-12-18T17:30",
    nasir,
    dhaka,
    "Handed in collected money",
    "BDT 12,400 · waiting for the manager",
  ),
  entry("2026-12-18T14:10", salma, chattogram, "Sent a transfer", "TR-116 to Dhaka Main Warehouse"),
  entry(
    "2026-12-18T11:00",
    imran,
    dhaka,
    "Put goods away",
    "Basmati rice 5 kg · 150 pieces to shelf B-2-31",
  ),
  entry(
    "2026-12-17T15:45",
    owner,
    "",
    "Changed a setting",
    "Expiry warning from 20 to 30 days before the date",
  ),
  entry(
    "2026-12-17T10:15",
    imran,
    dhaka,
    "Changed a credit limit",
    "Rahman Grocery · from BDT 60,000 to BDT 80,000",
  ),
  entry(
    "2026-12-16T12:35",
    salma,
    chattogram,
    "Recorded a supplier payment",
    "Fresh Foods Ltd · BDT 30,000 · bank transfer",
  ),
  entry(
    "2026-12-14T10:20",
    imran,
    dhaka,
    "Sent an order for approval",
    "PO-1042 · Pure Drops Water · BDT 84,000",
  ),
  entry(
    "2026-12-13T09:15",
    salma,
    chattogram,
    "Received a transfer",
    "TR-117 from Dhaka · 19 of 20 pieces · 1 missing",
  ),
];

function entry(
  at: string,
  who: TWho,
  warehouseName: string,
  action: string,
  detail: string,
): TActivityEntry {
  const [personName, personRole] = who;
  return { id: `${at}-${personName}`, at, personName, personRole, action, detail, warehouseName };
}
