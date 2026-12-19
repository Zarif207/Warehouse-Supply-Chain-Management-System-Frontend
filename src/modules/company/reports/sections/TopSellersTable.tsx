import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatBdt, formatCount } from "@/lib/formatNumber";
import type { TProductSalesRow } from "../reports.types";

type TTopSellersTableProps = {
  rows: TProductSalesRow[];
};

// Below this many days the stock can run out before a new order arrives.
const lowStockDays = 10;

export function TopSellersTable(props: TTopSellersTableProps) {
  const { rows } = props;

  return (
    <section aria-labelledby="top-sellers-heading">
      <Card>
        <h2 id="top-sellers-heading" className="px-4 pt-6 pb-3 text-title-md">
          Top sellers
        </h2>
        {rows.length === 0 ? (
          <p className="px-4 pb-6 text-body-sm text-muted">No sales in this period.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead className="text-right">Units sold</TableHead>
                <TableHead className="text-right">Revenue</TableHead>
                <TableHead className="text-right">Profit</TableHead>
                <TableHead>Days of stock left</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.product}>
                  <TableCell className="text-title-sm">{row.product}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCount(row.units)}
                  </TableCell>
                  <TableCell className="text-right whitespace-nowrap tabular-nums">
                    {formatBdt(row.revenue)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{getProfitShare(row)}%</TableCell>
                  <TableCell>
                    <Badge variant={row.daysOfStockLeft < lowStockDays ? "error" : "neutral"}>
                      {formatCount(row.daysOfStockLeft)} days
                      {row.daysOfStockLeft < lowStockDays && " · low"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>
    </section>
  );
}

// Profit as a share of what the shops paid.
function getProfitShare(row: TProductSalesRow) {
  if (row.revenue === 0) return 0;
  return Math.round(((row.revenue - row.cost) / row.revenue) * 100);
}
