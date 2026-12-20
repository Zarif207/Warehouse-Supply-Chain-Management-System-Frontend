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
import type { TProductStock } from "../inventory-calc";

type TInventoryTableProps = {
  stocks: TProductStock[];
  companySlug: string;
};

export function InventoryTable(props: TInventoryTableProps) {
  const { stocks, companySlug } = props;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Product</TableHead>
          <TableHead>Shelf</TableHead>
          <TableHead className="text-right">On hand</TableHead>
          <TableHead className="text-right">Reserved</TableHead>
          <TableHead className="text-right">Available</TableHead>
          <TableHead>Next expiry</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {stocks.map((stock) => (
          <TableRow key={stock.product.id}>
            <TableCell>
              <div className="flex flex-col">
                <Link
                  href={`/workspace/${companySlug}/products/${stock.product.id}`}
                  className="text-title-sm hover:underline"
                >
                  {stock.product.name}
                </Link>
                <span className="text-body-sm text-muted">
                  {stock.product.code} · carton of {formatCount(stock.product.piecesPerCarton)}
                </span>
              </div>
            </TableCell>
            <TableCell>
              {stock.shelves.length === 0 ? "—" : stock.shelves[0]}
              {stock.shelves.length > 1 && (
                <span className="text-body-sm text-muted"> +{stock.shelves.length - 1}</span>
              )}
            </TableCell>
            <TableCell className="text-right tabular-nums">{formatCount(stock.onHand)}</TableCell>
            <TableCell className="text-right tabular-nums">{formatCount(stock.reserved)}</TableCell>
            <TableCell className="text-right tabular-nums">
              {formatCount(stock.available)}
            </TableCell>
            <TableCell>{stock.nextExpiry ? formatDate(stock.nextExpiry) : "—"}</TableCell>
            <TableCell>
              <Badge variant={stock.needsAttention ? "error" : "neutral"}>
                {stock.statusLabel}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
