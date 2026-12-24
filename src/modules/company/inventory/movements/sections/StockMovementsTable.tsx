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
import { getReferencePath, movementLabels } from "../../inventory-calc";
import type { TMovement } from "../../inventory.types";

type TStockMovementsTableProps = {
  movements: TMovement[];
  companySlug: string;
};

export function StockMovementsTable(props: TStockMovementsTableProps) {
  const { movements, companySlug } = props;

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
        {movements.map((movement) => {
          const referencePath = getReferencePath(movement.referenceType, movement.referenceId);
          return (
            <TableRow key={movement.id}>
              <TableCell className="whitespace-nowrap">
                {formatDate(movement.createdAt.slice(0, 10))} {movement.createdAt.slice(11, 16)}
              </TableCell>
              <TableCell>{movementLabels[movement.movementType]}</TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <Link
                    href={`/workspace/${companySlug}/products/${movement.product.id}`}
                    className="hover:underline"
                  >
                    {movement.product.name}
                  </Link>
                  {movement.batch && (
                    <span className="text-body-sm text-muted">{movement.batch.batchNumber}</span>
                  )}
                </div>
              </TableCell>
              <TableCell>
                {movement.warehouse.name} · {movement.shelf.code}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {movement.quantityDelta > 0 ? "+" : "−"}
                {formatCount(Math.abs(movement.quantityDelta))}
              </TableCell>
              <TableCell>
                {referencePath ? (
                  <Link
                    href={`/workspace/${companySlug}/${referencePath}`}
                    className="hover:underline"
                  >
                    {movement.referenceNumber}
                  </Link>
                ) : (
                  (movement.referenceNumber ?? "—")
                )}
              </TableCell>
              <TableCell>{movement.createdBy?.name ?? "—"}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
