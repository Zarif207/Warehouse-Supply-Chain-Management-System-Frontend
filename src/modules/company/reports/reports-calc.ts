import type { TReportPeriod, TReportsData, TShopDueRow } from "./reports.types";

export const periods: TReportPeriod[] = ["30", "90", "180"];
export const defaultPeriod: TReportPeriod = "90";

export function toPeriod(raw: string | null): TReportPeriod {
  return periods.find((period) => period === raw) ?? defaultPeriod;
}

export function isOverdue(row: TShopDueRow) {
  return row.due > 0 && row.oldestUnpaidDays > row.paymentDays;
}

export function sumOf<TRow>(rows: TRow[], pick: (row: TRow) => number) {
  return rows.reduce((total, row) => total + pick(row), 0);
}

export function daysBetween(from: string, to: string) {
  return Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);
}

// Keeps the rows dated in the last `period` days, counted from the day the figures were read.
export function inPeriod<TRow>(
  rows: TRow[],
  getDate: (row: TRow) => string,
  asOf: string,
  period: TReportPeriod,
) {
  return rows.filter((row) => daysBetween(getDate(row), asOf) < Number(period));
}

export function getSummary(data: TReportsData, period: TReportPeriod) {
  const overdue = data.shopDues.filter(isOverdue);
  const losses = inPeriod(data.losses, (row) => row.date, data.asOf, period);
  return {
    stockValue: sumOf(data.stockValue, (row) => row.value),
    shopsWithDue: data.shopDues.filter((row) => row.due > 0).length,
    shopDues: sumOf(data.shopDues, (row) => row.due),
    overdueShops: overdue.length,
    overdueAmount: sumOf(overdue, (row) => row.due),
    losses: sumOf(losses, (row) => row.value),
    warehouses: data.warehouses.map((warehouse) => ({
      ...warehouse,
      stockValue: sumOf(
        data.stockValue.filter((row) => row.warehouseId === warehouse.id),
        (row) => row.value,
      ),
      losses: sumOf(
        losses.filter((row) => row.warehouseId === warehouse.id),
        (row) => row.value,
      ),
    })),
  };
}
