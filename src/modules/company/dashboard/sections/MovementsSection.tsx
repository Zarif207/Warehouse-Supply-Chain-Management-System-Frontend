import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCount } from "@/lib/formatNumber";
import type { TMovementRow } from "../dashboard.types";

type TMovementsSectionProps = {
  rows: TMovementRow[];
};

// The "View ledger" link joins when the stock movements page (inventory/movements) is built.
export function MovementsSection(props: TMovementsSectionProps) {
  const { rows } = props;

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle>Latest stock movements</CardTitle>
      </CardHeader>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Time</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Product</TableHead>
            <TableHead>Shelf</TableHead>
            <TableHead className="text-right">Change</TableHead>
            <TableHead>By</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id}>
              <TableCell>{row.time}</TableCell>
              <TableCell>
                <Badge variant="neutral">{row.type}</Badge>
              </TableCell>
              <TableCell>{row.product}</TableCell>
              <TableCell>{row.shelf}</TableCell>
              <TableCell className="text-right">
                {row.change > 0 ? "+" : "−"}
                {formatCount(Math.abs(row.change))}
              </TableCell>
              <TableCell>{row.by}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
