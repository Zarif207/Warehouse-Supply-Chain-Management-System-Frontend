import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/formatDate";
import { formatBdt } from "@/lib/formatNumber";
import type { TMonthRow } from "../reports.types";

type TMonthlyChartProps = {
  rows: TMonthRow[];
  asOf: string;
};

const lakh = 100_000;

// Both measures are BDT, so they share one scale that starts at zero.
export function MonthlyChart(props: TMonthlyChartProps) {
  const { rows, asOf } = props;
  const months = groupByMonth(rows);
  const step = getStep(Math.max(1, ...months.flatMap((item) => [item.sales, item.stockValue])));
  const top = step * 4;
  const ticks = [4, 3, 2, 1, 0].map((index) => index * step);

  return (
    <Card className="h-full">
      <CardHeader className="gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <CardTitle>Sales and stock value, by month</CardTitle>
          <p className="text-caption-sm text-muted">
            In lakh BDT. The last month runs up to {formatDate(asOf)}.
          </p>
        </div>
        <ul className="flex items-center gap-4 text-caption-sm text-muted">
          <li className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-primary" aria-hidden="true" />
            Sales
          </li>
          <li className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-ink" aria-hidden="true" />
            Stock value
          </li>
        </ul>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {/* The table below holds the same figures for screen readers and keyboards. */}
        <div className="flex gap-3 pt-2" aria-hidden="true">
          <div className="flex h-48 flex-col justify-between text-right text-caption-sm text-muted tabular-nums">
            {ticks.map((tick) => (
              <span key={tick} className="h-0 -translate-y-2">
                {tick / lakh}
              </span>
            ))}
          </div>
          <div className="min-w-0 flex-1">
            <div className="relative h-48">
              <div className="absolute inset-0 flex flex-col justify-between">
                {ticks.map((tick) => (
                  <span key={tick} className="h-0 border-t border-hairline-soft" />
                ))}
              </div>
              <div className="relative flex h-full gap-2">
                {months.map((item) => (
                  <div
                    key={item.month}
                    className="group relative flex h-full flex-1 items-end justify-center gap-0.5"
                  >
                    <div
                      className="w-full max-w-6 rounded-t-xs bg-primary"
                      style={{ height: `${(item.sales / top) * 100}%` }}
                    />
                    <div
                      className="w-full max-w-6 rounded-t-xs bg-ink"
                      style={{ height: `${(item.stockValue / top) * 100}%` }}
                    />
                    <div className="pointer-events-none absolute top-0 left-1/2 z-10 hidden -translate-x-1/2 flex-col gap-1 rounded-sm bg-canvas p-3 text-caption-sm whitespace-nowrap shadow-float group-hover:flex">
                      <span className="text-caption">{item.month}</span>
                      <span>Sales {formatBdt(item.sales)}</span>
                      <span>Stock value {formatBdt(item.stockValue)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-2 pt-2 text-center text-caption-sm text-muted">
              {months.map((item) => (
                <span key={item.month} className="flex-1">
                  {item.month}
                </span>
              ))}
            </div>
          </div>
        </div>

        <details>
          <summary className="w-fit cursor-pointer text-caption underline">Show as a table</summary>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Month</TableHead>
                <TableHead className="text-right">Sales</TableHead>
                <TableHead className="text-right">Stock value</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {months.map((item) => (
                <TableRow key={item.month}>
                  <TableCell>{item.month}</TableCell>
                  <TableCell className="text-right tabular-nums">{formatBdt(item.sales)}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatBdt(item.stockValue)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </details>
      </CardContent>
    </Card>
  );
}

// Adds the warehouses of one month together and keeps the month order.
function groupByMonth(rows: TMonthRow[]) {
  const months = new Map<string, { month: string; sales: number; stockValue: number }>();
  for (const row of rows) {
    const item = months.get(row.month) ?? { month: row.month, sales: 0, stockValue: 0 };
    item.sales += row.sales;
    item.stockValue += row.stockValue;
    months.set(row.month, item);
  }
  return [...months.values()];
}

// A round gap between grid lines, so four gaps cover the tallest bar.
function getStep(max: number) {
  const raw = max / 4;
  const size = 10 ** Math.floor(Math.log10(raw));
  const factor = [1, 2, 2.5, 5].find((item) => item * size >= raw) ?? 10;
  return factor * size;
}
