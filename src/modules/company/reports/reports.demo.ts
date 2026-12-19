import type { TWorkspaceRole } from "@/modules/company/workspace-shell/workspace-nav";
import type {
  TLossRow,
  TProductSalesRow,
  TReportsData,
  TReportWarehouse,
  TShopDueRow,
  TSupplierPayableRow,
} from "./reports.types";

// DEMO DATA: no backend contract exists for reports yet. Replace with a module service and hook
// (see .ai/rules/api.md). Never use it in production. Shops, suppliers, products and warehouses
// match the other demo files.
const dhaka: TReportWarehouse = { id: "w-dhaka", name: "Dhaka Main Warehouse" };
const chattogram: TReportWarehouse = { id: "w-ctg", name: "Chattogram Warehouse" };

// A manager sees only the warehouses they manage; the owner sees the whole company. Shop and
// supplier dues belong to the company, as on the Shops and Suppliers pages.
export function getDemoReports(role: TWorkspaceRole): TReportsData {
  const warehouses = role === "owner" ? [dhaka, chattogram] : [dhaka];
  const isVisible = (id: string) => warehouses.some((warehouse) => warehouse.id === id);
  const inScope = (row: { warehouseId: string }) => isVisible(row.warehouseId);

  return {
    ...demoCompany,
    warehouses,
    stockValue: demoCompany.stockValue.filter(inScope),
    expiring: demoCompany.expiring.filter(inScope),
    losses: demoCompany.losses.filter(inScope),
    months: demoCompany.months.filter(inScope),
    transferDifferences: demoCompany.transferDifferences.filter(
      (row) => isVisible(row.fromWarehouseId) || isVisible(row.toWarehouseId),
    ),
    topSellers: {
      "30": getTopSellers(30, isVisible),
      "90": getTopSellers(90, isVisible),
      "180": getTopSellers(180, isVisible),
    },
  };
}

// Pieces sold a day and pieces available now, in Dhaka and in Chattogram.
const demoProducts = [
  { product: "Atta 2 kg", price: 330, cost: 295, perDay: [18, 10], available: [640, 360] },
  { product: "Soybean oil 5 L", price: 940, cost: 835, perDay: [4, 2], available: [24, 12] },
  { product: "Sugar 1 kg", price: 128, cost: 118, perDay: [25, 15], available: [980, 600] },
  { product: "Green tea 100 bags", price: 490, cost: 410, perDay: [6, 3], available: [200, 115] },
  { product: "Mango juice 1 L", price: 78, cost: 62, perDay: [5, 3], available: [42, 22] },
];

function getTopSellers(days: number, isVisible: (id: string) => boolean): TProductSalesRow[] {
  const scope = [dhaka, chattogram].map((warehouse) => isVisible(warehouse.id));
  const sum = (values: number[]) =>
    values.reduce((total, value, index) => total + (scope[index] ? value : 0), 0);
  return demoProducts
    .map((item) => {
      const units = sum(item.perDay) * days;
      return {
        product: item.product,
        units,
        revenue: units * item.price,
        cost: units * item.cost,
        daysOfStockLeft: Math.floor(sum(item.available) / sum(item.perDay)),
      };
    })
    .sort((a, b) => b.revenue - a.revenue);
}

const demoCompany: Omit<TReportsData, "warehouses" | "topSellers"> = {
  asOf: "2026-12-19",
  expiringSoonDays: 30,
  stockValue: [
    { warehouseId: "w-dhaka", category: "Rice, flour and sugar", pieces: 7850, value: 1240000 },
    { warehouseId: "w-dhaka", category: "Cooking oil", pieces: 730, value: 610000 },
    { warehouseId: "w-dhaka", category: "Drinks and tea", pieces: 5200, value: 520000 },
    { warehouseId: "w-dhaka", category: "Household", pieces: 2900, value: 410000 },
    { warehouseId: "w-dhaka", category: "Biscuits and snacks", pieces: 9100, value: 340000 },
    { warehouseId: "w-ctg", category: "Rice, flour and sugar", pieces: 4400, value: 690000 },
    { warehouseId: "w-ctg", category: "Cooking oil", pieces: 395, value: 330000 },
    { warehouseId: "w-ctg", category: "Drinks and tea", pieces: 3150, value: 310000 },
    { warehouseId: "w-ctg", category: "Household", pieces: 1620, value: 230000 },
    { warehouseId: "w-ctg", category: "Biscuits and snacks", pieces: 4800, value: 180000 },
  ],
  shopDues: [
    shopDue("c-003", "City Mart", "Dhanmondi", 215000, 30, 19),
    shopDue("c-006", "Bismillah Traders", "Motijheel", 118000, 15, 10),
    shopDue("c-002", "Rahman Grocery", "Uttara", 64500, 15, 12),
    shopDue("c-008", "Star Pharmacy & Store", "Gulshan 2", 31000, 15, 24),
    shopDue("c-005", "Happy Corner", "Banani", 12000, 15, 33),
    shopDue("c-001", "Karim Store", "Mirpur 10", 1260, 15, 5),
  ],
  expiring: [
    {
      id: "x-1",
      warehouseId: "w-ctg",
      product: "Mango juice 1 L",
      batch: "MJ-2610",
      expiresOn: "2026-12-28",
      pieces: 22,
      value: 1364,
    },
    {
      id: "x-2",
      warehouseId: "w-dhaka",
      product: "Cream biscuits 200 g",
      batch: "CB-2612",
      expiresOn: "2027-01-08",
      pieces: 200,
      value: 4800,
    },
    {
      id: "x-3",
      warehouseId: "w-dhaka",
      product: "Green tea 100 bags",
      batch: "GT-2511",
      expiresOn: "2027-01-15",
      pieces: 140,
      value: 57400,
    },
  ],
  supplierPayables: [
    payable("s-006", "BrightLite Electric", 465000, 0, 155000),
    payable("s-001", "Fresh Foods Ltd", 279100, 3100, 92000),
    payable("s-007", "Golden Grain Mill", 195540, 3540, 64000),
    payable("s-004", "Steel & Fix Hardware", 144000, 0, 48000),
    payable("s-003", "Pure Drops Water", 64590, 840, 21250),
    payable("s-002", "Sweet Bites Biscuits", 46250, 0, 46250),
    payable("s-005", "Comfort Furniture", 46250, 0, 46250),
  ],
  transferDifferences: [
    {
      id: "td-1",
      number: "TR-117",
      receivedOn: "2026-12-13",
      fromWarehouseId: "w-dhaka",
      toWarehouseId: "w-ctg",
      product: "Green tea 100 bags",
      missing: 1,
      damaged: 0,
      value: 410,
    },
    {
      id: "td-2",
      number: "TR-109",
      receivedOn: "2026-11-04",
      fromWarehouseId: "w-ctg",
      toWarehouseId: "w-dhaka",
      product: "Mango juice 1 L",
      missing: 0,
      damaged: 4,
      value: 248,
    },
  ],
  losses: [
    loss("2026-12-14", "w-dhaka", "Mango juice 1 L", "disposed", 40, 62, "Damaged bottles"),
    loss("2026-12-09", "w-ctg", "Atta 2 kg", "disposed", 8, 295, "Torn bags"),
    loss("2026-12-02", "w-dhaka", "Atta 2 kg", "count_correction", 12, 295, "Lost"),
    loss("2026-11-21", "w-dhaka", "Soybean oil 5 L", "disposed", 2, 835, "Leaking"),
    loss("2026-11-12", "w-ctg", "Mango juice 1 L", "disposed", 20, 62, "Expired"),
    loss("2026-10-30", "w-dhaka", "Sugar 1 kg", "count_correction", 10, 118, "Lost"),
    loss("2026-10-18", "w-ctg", "Drinking water 1 L", "disposed", 60, 14, "Damaged bottles"),
    loss("2026-10-06", "w-dhaka", "Cream biscuits 200 g", "disposed", 20, 24, "Expired"),
    loss("2026-08-25", "w-dhaka", "Green tea 100 bags", "count_correction", 3, 410, "Lost"),
    loss("2026-07-16", "w-ctg", "Sugar 1 kg", "disposed", 14, 118, "Wet bags"),
  ],
  months: [
    ...month("Jul", [1200000, 600000], [3900000, 2200000]),
    ...month("Aug", [1320000, 680000], [3750000, 2100000]),
    ...month("Sep", [1450000, 740000], [3500000, 1950000]),
    ...month("Oct", [1400000, 710000], [3600000, 2000000]),
    ...month("Nov", [1620000, 830000], [3350000, 1850000]),
    ...month("Dec", [980000, 500000], [3120000, 1740000]),
  ],
};

function shopDue(
  id: string,
  shop: string,
  area: string,
  due: number,
  paymentDays: number,
  oldestUnpaidDays: number,
): TShopDueRow {
  return { id, shop, area, due, paymentDays, oldestUnpaidDays };
}

function payable(
  id: string,
  supplier: string,
  received: number,
  debitNotes: number,
  paid: number,
): TSupplierPayableRow {
  return { id, supplier, received, debitNotes, paid };
}

function loss(
  date: string,
  warehouseId: string,
  product: string,
  kind: TLossRow["kind"],
  pieces: number,
  unitCost: number,
  reason: string,
): TLossRow {
  const isDhaka = warehouseId === dhaka.id;
  return {
    id: `${date}-${product}`,
    date,
    warehouseId,
    product,
    kind,
    pieces,
    value: pieces * unitCost,
    reason,
    recordedBy: isDhaka ? "Farhana Akter" : "Jewel Rana",
    approvedBy: isDhaka ? "Imran Hossain" : "Salma Begum",
  };
}

function month(name: string, sales: [number, number], stockValue: [number, number]) {
  return [dhaka, chattogram].map((warehouse, index) => ({
    month: name,
    warehouseId: warehouse.id,
    sales: sales[index],
    stockValue: stockValue[index],
  }));
}
