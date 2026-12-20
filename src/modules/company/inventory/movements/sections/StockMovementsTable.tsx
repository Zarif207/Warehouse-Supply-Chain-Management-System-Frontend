import { Link } from "@/components/navigation/Link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { movementLabels } from "../../inventory-calc";
import type { TMovement } from "../../inventory.types";

type TStockMovementsTableProps = {
  movements: TMovement[];
  productNames: Record<string, string>;
  companySlug: string;
};

export function StockMovementsTable(props: TStockMovementsTableProps) {
  const { movements, productNames, companySlug } = props;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Time</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Product · batch</TableHead>
          <TableHead>Location</TableHead>
          <TableHead className="text-right">Change</TableHead>
          <TableHead>Reference</TableHead>
          <TableHead>By</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {movements.map((movement) => (
          <TableRow key={movement.id}>
            <TableCell className="whitespace-nowrap">
              {formatDate(movement.at.slice(0, 10))} {movement.at.slice(11)}
            </TableCell>
            <TableCell>{movementLabels[movement.type]}</TableCell>
            <TableCell>
              <div className="flex flex-col">
                <Link
                  href={`/workspace/${companySlug}/products/${movement.productId}`}
                  className="hover:underline"
                >
                  {productNames[movement.productId]}
                </Link>
                {movement.batch && (
                  <span className="text-body-sm text-muted">{movement.batch}</span>
                )}
              </div>
            </TableCell>
            <TableCell>
              {movement.warehouseName} · {movement.place}
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {movement.type === "reserved" ? "" : movement.change > 0 ? "+" : "−"}
              {formatCount(Math.abs(movement.change))}
            </TableCell>
            <TableCell>
              {movement.referencePath ? (
                <Link
                  href={`/workspace/${companySlug}/${movement.referencePath}`}
                  className="hover:underline"
                >
                  {movement.reference}
                </Link>
              ) : (
                movement.reference
              )}
            </TableCell>
            <TableCell>{movement.by}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
