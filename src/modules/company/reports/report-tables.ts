import { formatDate } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { addMoney, formatMoney } from "@/lib/money";
import type { TReports } from "./reports.types";

export const reportLibrary = [
  {
    id: "stock-value",
    title: "Stock value",
    description: "At buying price, by warehouse, without quarantine",
  },
  { id: "shop-dues", title: "Shop dues", description: "Who owes what" },
  {
    id: "supplier-payables",
    title: "Supplier dues",
    description: "What each supplier is still owed",
  },
  {
    id: "transfer-differences",
    title: "Transfer differences",
    description: "Pieces missing or damaged between warehouses",
  },
  {
    id: "losses",
    title: "Losses",
    description: "Every disposal and count correction",
  },
] as const;

export type TReportId = (typeof reportLibrary)[number]["id"];

export const defaultReportId: TReportId = "stock-value";

export function toReportId(raw: string | null): TReportId {
  return reportLibrary.find((report) => report.id === raw)?.id ?? defaultReportId;
}

export type TReportTable = {
  note: string;
  columns: { label: string; isNumber?: boolean }[];
  rows: { id: string; cells: string[] }[];
  // The last row. Empty cells stay blank.
  total: string[];
  empty: string;
};

export function sumMoney(values: string[]) {
  return addMoney("0", ...values);
}

const lossLabels = { DISPOSED: "Disposed", COUNT_DIFFERENCE: "Count correction" } as const;

export function buildReport(id: TReportId, data: TReports): TReportTable {
  const note = `On ${formatDate(data.dataAsOf.slice(0, 10))}`;
  switch (id) {
    case "stock-value":
      return {
        note,
        columns: [{ label: "Warehouse" }, { label: "Value", isNumber: true }],
        rows: data.stockValueByWarehouse.map((row) => ({
          id: row.warehouse.id,
          cells: [row.warehouse.name, formatMoney(row.value)],
        })),
        total: ["Total", formatMoney(sumMoney(data.stockValueByWarehouse.map((row) => row.value)))],
        empty: "No stock in your warehouses yet.",
      };
    case "shop-dues":
      return {
        note,
        columns: [{ label: "Shop" }, { label: "Due", isNumber: true }],
        rows: data.shopDues.map((row) => ({
          id: row.shop.id,
          cells: [row.shop.name, formatMoney(row.due)],
        })),
        total: ["Total", formatMoney(sumMoney(data.shopDues.map((row) => row.due)))],
        empty: "No shop owes you money.",
      };
    case "supplier-payables":
      return {
        note,
        columns: [{ label: "Supplier" }, { label: "Due", isNumber: true }],
        rows: data.supplierDues.map((row) => ({
          id: row.supplier.id,
          cells: [row.supplier.name, formatMoney(row.due)],
        })),
        total: ["Total", formatMoney(sumMoney(data.supplierDues.map((row) => row.due)))],
        empty: "No supplier is owed money, or the owner has not shared it with you.",
      };
    case "transfer-differences":
      return {
        note,
        columns: [{ label: "Transfer" }, { label: "Received" }, { label: "Value", isNumber: true }],
        rows: data.transferDifferences.map((row) => ({
          id: row.transferNumber,
          cells: [
            row.transferNumber,
            formatDate(row.receivedAt.slice(0, 10)),
            formatMoney(row.value),
          ],
        })),
        total: [
          "Total",
          "",
          formatMoney(sumMoney(data.transferDifferences.map((row) => row.value))),
        ],
        empty: "No transfer arrived with a difference.",
      };
    case "losses":
      return {
        note,
        columns: [
          { label: "Date" },
          { label: "Warehouse" },
          { label: "Product" },
          { label: "Kind" },
          { label: "Pieces", isNumber: true },
          { label: "Value", isNumber: true },
        ],
        rows: data.losses.map((row, index) => ({
          id: `${row.at}-${row.product.id}-${index}`,
          cells: [
            formatDate(row.at.slice(0, 10)),
            row.warehouse.name,
            row.product.name,
            lossLabels[row.kind],
            formatCount(row.quantity),
            formatMoney(row.value),
          ],
        })),
        total: [
          "Total",
          "",
          "",
          "",
          "",
          formatMoney(sumMoney(data.losses.map((row) => row.value))),
        ],
        empty: "No disposal or count correction yet.",
      };
  }
}
