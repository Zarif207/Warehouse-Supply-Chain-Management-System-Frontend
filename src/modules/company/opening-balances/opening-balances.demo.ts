import type { TWorkspaceRole } from "@/modules/company/workspace-shell/workspace-nav";
import type { TOpeningData, TOpeningWarehouse } from "./opening-balances.types";

// DEMO DATA: no backend contract exists for opening balances yet. Replace with a module service and
// hook (see .ai/rules/api.md). Never use it in production. Ids, names and prices match the
// products, warehouses, shops and suppliers demo files.

// A manager enters goods for their own warehouses only. The backend must apply the same rule.
export function getDemoOpeningData(role: TWorkspaceRole): TOpeningData {
  return {
    ...demoOpeningData,
    warehouses: role === "owner" ? demoWarehouses : demoWarehouses.slice(0, 1),
  };
}

const demoWarehouses: TOpeningWarehouse[] = [
  {
    id: "w-dhaka",
    name: "Dhaka Main Warehouse",
    shelves: ["A-01-01", "A-01-02", "A-01-03", "A-02-01", "A-02-02", "B-01-01"],
  },
  {
    id: "w-ctg",
    name: "Chattogram Warehouse",
    shelves: ["A-01-01", "A-01-02", "B-01-01", "B-01-02"],
  },
  { id: "w-sylhet", name: "Sylhet Warehouse", shelves: ["A-01-01", "A-01-02"] },
];

const demoOpeningData: Omit<TOpeningData, "warehouses"> = {
  today: "2026-12-19",
  products: [
    product("p-001", "Mango juice 250 ml", 24, 18, true),
    product("p-002", "Cream biscuits 100 g", 48, 12, true),
    product("p-003", "Hex bolts M8 x 40 mm", 1, 95, false),
    product("p-005", "Drinking water 1 L", 12, 14, true),
    product("p-006", "LED bulb 9 W", 20, 85, false),
    product("p-007", "Basmati rice 5 kg", 4, 640, true),
    product("p-008", "Notebook A5, 120 pages", 50, 38, false),
    product("p-012", "Tea leaves 500 g", 20, 190, true),
  ],
  shops: [
    { id: "c-001", name: "Karim Store" },
    { id: "c-002", name: "Rahman Grocery" },
    { id: "c-003", name: "City Mart" },
    { id: "c-004", name: "Noor Variety Store" },
    { id: "c-005", name: "Happy Corner" },
    { id: "c-006", name: "Bismillah Traders" },
    { id: "c-007", name: "Green Leaf Mart" },
    { id: "c-008", name: "Star Pharmacy & Store" },
  ],
  suppliers: [
    { id: "s-001", name: "Fresh Foods Ltd" },
    { id: "s-002", name: "Sweet Bites Biscuits" },
    { id: "s-003", name: "Pure Drops Water" },
    { id: "s-004", name: "Steel & Fix Hardware" },
    { id: "s-005", name: "Comfort Furniture" },
    { id: "s-006", name: "BrightLite Electric" },
    { id: "s-007", name: "Golden Grain Mill" },
  ],
};

function product(
  id: string,
  name: string,
  piecesPerCarton: number,
  buyingPrice: number,
  tracksBatches: boolean,
) {
  return { id, name, piecesPerCarton, buyingPrice, tracksBatches };
}
