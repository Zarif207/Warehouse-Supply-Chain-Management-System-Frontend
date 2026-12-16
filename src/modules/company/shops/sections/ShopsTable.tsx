import { MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatBdt } from "@/lib/formatNumber";
import { getOverdueDays, isOverdue, isOverLimit } from "../shop-credit";
import type { TShop } from "../shops.types";

type TShopsTableProps = {
  shops: TShop[];
  canEdit: boolean;
  onEdit: (shop: TShop) => void;
};

export function ShopsTable(props: TShopsTableProps) {
  const { shops, canEdit, onEdit } = props;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Shop</TableHead>
          <TableHead>SR</TableHead>
          <TableHead className="text-right">Due</TableHead>
          <TableHead className="text-right">Credit limit</TableHead>
          <TableHead className="text-right">Oldest unpaid</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {shops.map((shop) => (
          <TableRow key={shop.id}>
            <TableCell>
              <div className="flex flex-col">
                <span className="text-title-sm">{shop.name}</span>
                <span className="text-body-sm text-muted">
                  {shop.area} · {shop.phone}
                </span>
              </div>
            </TableCell>
            <TableCell>{shop.salesRep}</TableCell>
            <TableCell className="text-right tabular-nums whitespace-nowrap">
              {formatBdt(shop.due)}
            </TableCell>
            <TableCell className="text-right tabular-nums whitespace-nowrap">
              {formatBdt(shop.creditLimit)}
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {shop.oldestUnpaidDays === null ? "—" : `${shop.oldestUnpaidDays} days ago`}
            </TableCell>
            <TableCell>
              <ShopStatus shop={shop} />
            </TableCell>
            <TableCell className="text-right">
              {canEdit && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="icon" size="icon" aria-label={`Actions for ${shop.name}`}>
                      <MoreHorizontal aria-hidden="true" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onSelect={() => onEdit(shop)}>Edit shop</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function ShopStatus(props: { shop: TShop }) {
  const { shop } = props;

  if (isOverLimit(shop)) return <Badge variant="error">Over limit</Badge>;
  if (isOverdue(shop)) return <Badge variant="error">Overdue · {getOverdueDays(shop)} days</Badge>;
  if (shop.due > 0) return <Badge variant="outline">Unpaid</Badge>;
  if (shop.balance > 0) return <Badge variant="neutral">Balance {formatBdt(shop.balance)}</Badge>;
  return <Badge variant="neutral">Paid</Badge>;
}
