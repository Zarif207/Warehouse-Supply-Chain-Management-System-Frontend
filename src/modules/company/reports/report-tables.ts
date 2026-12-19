import { formatDate } from "@/lib/formatDate";
import { formatBdt, formatCount } from "@/lib/formatNumber";
import { daysBetween, inPeriod, isOverdue, sumOf } from "./reports-calc";
import type { TReportPeriod, TReportsData } from "./reports.types";

export const reportLibrary = [
  {
    id: "stock-value",
    title: "Stock value",
    description: "At buying price, by warehouse, without quarantine",
  },
  { id: "shop-dues", title: "Shop dues", description: "Who owes what, and who is overdue" },
  { id: "expiring", title: "Expiring soon", description: "Batches close to their expiry date" },
  {
    id: "supplier-payables",
    title: "Supplier payables",
    description: "Owed, paid, due and debit notes",
  },
  {
    id: "transfer-differences",
    title: "Transfer differences",
    description: "Pieces missing or damaged between warehouses",
  },
  {
    id: "losses",
    title: "Losses",
    description: "Every disposal and count correction, with reason and names",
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

export function buildReport(
  id: TReportId,
  data: TReportsData,
  period: TReportPeriod,
): TReportTable {
  switch (id) {
    case "stock-value":
      return buildStockValue(data);
    case "shop-dues":
      return buildShopDues(data);
    case "expiring":
      return buildExpiring(data);
    case "supplier-payables":
      return buildSupplierPayables(data);
    case "transfer-differences":
      return buildTransferDifferences(data, period);
    case "losses":
      return buildLosses(data, period);
  }
}

function buildStockValue(data: TReportsData): TReportTable {
  return {
    note: `On ${formatDate(data.asOf)}`,
    columns: [
      { label: "Warehouse" },
      { label: "Category" },
      { label: "Pieces", isNumber: true },
      { label: "Value", isNumber: true },
    ],
    rows: data.stockValue.map((row) => ({
      id: `${row.warehouseId}-${row.category}`,
      cells: [
        getWarehouseName(data, row.warehouseId),
        row.category,
        formatCount(row.pieces),
        formatBdt(row.value),
      ],
    })),
    total: [
      "Total",
      "",
      formatCount(sumOf(data.stockValue, (row) => row.pieces)),
      formatBdt(sumOf(data.stockValue, (row) => row.value)),
    ],
    empty: "No stock in your warehouses yet.",
  };
}

function buildShopDues(data: TReportsData): TReportTable {
  return {
    note: `On ${formatDate(data.asOf)}`,
    columns: [
      { label: "Shop" },
      { label: "Area" },
      { label: "Due", isNumber: true },
      { label: "Oldest unpaid", isNumber: true },
      { label: "Payment time", isNumber: true },
      { label: "Status" },
    ],
    rows: data.shopDues.map((row) => ({
      id: row.id,
      cells: [
        row.shop,
        row.area,
        formatBdt(row.due),
        formatDays(row.oldestUnpaidDays),
        formatDays(row.paymentDays),
        isOverdue(row)
          ? `Overdue by ${formatDays(row.oldestUnpaidDays - row.paymentDays)}`
          : "On time",
      ],
    })),
    total: ["Total", "", formatBdt(sumOf(data.shopDues, (row) => row.due)), "", "", ""],
    empty: "No shop owes you money.",
  };
}

function buildExpiring(data: TReportsData): TReportTable {
  return {
    note: `Within ${formatDays(data.expiringSoonDays)} of ${formatDate(data.asOf)}`,
    columns: [
      { label: "Product" },
      { label: "Batch" },
      { label: "Warehouse" },
      { label: "Expires" },
      { label: "Days left", isNumber: true },
      { label: "Pieces", isNumber: true },
      { label: "Value", isNumber: true },
    ],
    rows: data.expiring.map((row) => ({
      id: row.id,
      cells: [
        row.product,
        row.batch,
        getWarehouseName(data, row.warehouseId),
        formatDate(row.expiresOn),
        formatCount(daysBetween(data.asOf, row.expiresOn)),
        formatCount(row.pieces),
        formatBdt(row.value),
      ],
    })),
    total: [
      "Total",
      "",
      "",
      "",
      "",
      formatCount(sumOf(data.expiring, (row) => row.pieces)),
      formatBdt(sumOf(data.expiring, (row) => row.value)),
    ],
    empty: "Nothing expires soon.",
  };
}

function buildSupplierPayables(data: TReportsData): TReportTable {
  const rows = data.supplierPayables.map((row) => {
    const owed = row.received - row.debitNotes;
    return { ...row, owed, due: owed - row.paid };
  });
  return {
    note: `On ${formatDate(data.asOf)}. Owed is goods received less debit notes.`,
    columns: [
      { label: "Supplier" },
      { label: "Goods received", isNumber: true },
      { label: "Debit notes", isNumber: true },
      { label: "Owed", isNumber: true },
      { label: "Paid", isNumber: true },
      { label: "Due", isNumber: true },
    ],
    rows: rows.map((row) => ({
      id: row.id,
      cells: [
        row.supplier,
        formatBdt(row.received),
        formatBdt(row.debitNotes),
        formatBdt(row.owed),
        formatBdt(row.paid),
        formatBdt(row.due),
      ],
    })),
    total: [
      "Total",
      formatBdt(sumOf(rows, (row) => row.received)),
      formatBdt(sumOf(rows, (row) => row.debitNotes)),
      formatBdt(sumOf(rows, (row) => row.owed)),
      formatBdt(sumOf(rows, (row) => row.paid)),
      formatBdt(sumOf(rows, (row) => row.due)),
    ],
    empty: "You have not received goods from a supplier yet.",
  };
}

function buildTransferDifferences(data: TReportsData, period: TReportPeriod): TReportTable {
  const rows = inPeriod(data.transferDifferences, (row) => row.receivedOn, data.asOf, period);
  return {
    note: `Last ${period} days`,
    columns: [
      { label: "Transfer" },
      { label: "Received" },
      { label: "From" },
      { label: "To" },
      { label: "Product" },
      { label: "Missing", isNumber: true },
      { label: "Damaged", isNumber: true },
      { label: "Value", isNumber: true },
    ],
    rows: rows.map((row) => ({
      id: row.id,
      cells: [
        row.number,
        formatDate(row.receivedOn),
        getWarehouseName(data, row.fromWarehouseId),
        getWarehouseName(data, row.toWarehouseId),
        row.product,
        formatCount(row.missing),
        formatCount(row.damaged),
        formatBdt(row.value),
      ],
    })),
    total: [
      "Total",
      "",
      "",
      "",
      "",
      formatCount(sumOf(rows, (row) => row.missing)),
      formatCount(sumOf(rows, (row) => row.damaged)),
      formatBdt(sumOf(rows, (row) => row.value)),
    ],
    empty: "Every transfer arrived complete in this period.",
  };
}

function buildLosses(data: TReportsData, period: TReportPeriod): TReportTable {
  const rows = inPeriod(data.losses, (row) => row.date, data.asOf, period);
  return {
    note: `Last ${period} days, at buying price`,
    columns: [
      { label: "Date" },
      { label: "Product" },
      { label: "Warehouse" },
      { label: "Type" },
      { label: "Reason" },
      { label: "Pieces", isNumber: true },
      { label: "Value", isNumber: true },
      { label: "Recorded by" },
      { label: "Approved by" },
    ],
    rows: rows.map((row) => ({
      id: row.id,
      cells: [
        formatDate(row.date),
        row.product,
        getWarehouseName(data, row.warehouseId),
        row.kind === "disposed" ? "Disposed" : "Count correction",
        row.reason,
        formatCount(row.pieces),
        formatBdt(row.value),
        row.recordedBy,
        row.approvedBy,
      ],
    })),
    total: [
      "Total",
      "",
      "",
      "",
      "",
      formatCount(sumOf(rows, (row) => row.pieces)),
      formatBdt(sumOf(rows, (row) => row.value)),
      "",
      "",
    ],
    empty: "No losses in this period.",
  };
}

// A manager can see a transfer whose other end is a warehouse outside their list.
function getWarehouseName(data: TReportsData, id: string) {
  return data.warehouses.find((warehouse) => warehouse.id === id)?.name ?? "Another warehouse";
}

function formatDays(days: number) {
  return `${formatCount(days)} ${days === 1 ? "day" : "days"}`;
}
