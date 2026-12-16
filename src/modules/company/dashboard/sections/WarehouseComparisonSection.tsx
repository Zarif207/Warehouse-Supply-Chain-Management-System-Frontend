import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatBdt, formatCount } from "@/lib/formatNumber";
import type { TWarehouseRow } from "../dashboard.types";

type TWarehouseComparisonSectionProps = {
  warehouses: TWarehouseRow[];
  title: string;
};

export function WarehouseComparisonSection(props: TWarehouseComparisonSectionProps) {
  const { warehouses, title } = props;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-display-sm">{title}</CardTitle>
        <CardDescription>
          Stock value, low stock and today&apos;s orders per warehouse.
        </CardDescription>
      </CardHeader>
      <CardContent className="px-2 pt-2 pb-2 sm:px-2">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Warehouse</TableHead>
              <TableHead className="text-right">Stock value</TableHead>
              <TableHead className="text-right">Low stock</TableHead>
              <TableHead className="text-right">Orders today</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {warehouses.map((warehouse) => (
              <TableRow key={warehouse.id}>
                <TableCell className="text-title-sm">{warehouse.name}</TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatBdt(warehouse.stockValue)}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatCount(warehouse.lowStockItems)}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatCount(warehouse.ordersToday)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
