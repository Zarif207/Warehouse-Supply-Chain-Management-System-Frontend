import { Badge } from "@/components/ui/badge";
import { Link } from "@/components/navigation/Link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCount } from "@/lib/formatNumber";
import { formatDate } from "@/lib/formatDate";
import type { TInventoryRow } from "../inventory.types";

type TInventoryTableProps = {
  rows: TInventoryRow[];
  companySlug: string;
};

// The one status the row shows, worst first. Every status also has a text label.
function getStatus(row: TInventoryRow) {
  if (row.onHand === 0) return "Out of stock";
  if (row.isLow) return "Low stock";
  if (row.isExpiringSoon) return "Expiring soon";
  return "In stock";
}

export function InventoryTable(props: TInventoryTableProps) {
  const { rows, companySlug } = props;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Product</TableHead>
          <TableHead>Warehouse</TableHead>
          <TableHead className="text-right">On hand</TableHead>
          <TableHead className="text-right">Reserved</TableHead>
          <TableHead className="text-right">Available</TableHead>
          <TableHead className="text-right">Quarantine</TableHead>
          <TableHead>Next expiry</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => {
          const status = getStatus(row);
          return (
            <TableRow key={`${row.product.id}-${row.warehouse.id}`}>
              <TableCell>
                <div className="flex flex-col">
                  <Link
                    href={`/workspace/${companySlug}/products/${row.product.id}`}
                    className="text-title-sm hover:underline"
                  >
                    {row.product.name}
                  </Link>
                  <span className="text-body-sm text-muted">{row.product.sku}</span>
                </div>
              </TableCell>
              <TableCell>{row.warehouse.name}</TableCell>
              <TableCell className="text-right tabular-nums">{formatCount(row.onHand)}</TableCell>
              <TableCell className="text-right tabular-nums">{formatCount(row.reserved)}</TableCell>
              <TableCell className="text-right tabular-nums">
                {formatCount(row.available)}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {formatCount(row.quarantined)}
              </TableCell>
              <TableCell>{row.nextExpiryDate ? formatDate(row.nextExpiryDate) : "—"}</TableCell>
              <TableCell>
                <Badge variant={status === "In stock" ? "neutral" : "error"}>{status}</Badge>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
