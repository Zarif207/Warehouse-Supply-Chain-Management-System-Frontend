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
import { isOverLimit } from "../shop-credit";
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
          <TableHead>Contact</TableHead>
          <TableHead className="text-right">Credit limit</TableHead>
          <TableHead className="text-right">Payment days</TableHead>
          <TableHead className="text-right">Due (baki)</TableHead>
          <TableHead className="text-right">Balance</TableHead>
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
                <span className="text-body-sm text-muted">{shop.area}</span>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex flex-col">
                <span>{shop.contactPerson}</span>
                <span className="text-body-sm text-muted">{shop.phone}</span>
              </div>
            </TableCell>
            <TableCell className="text-right tabular-nums whitespace-nowrap">
              {formatBdt(shop.creditLimit)}
            </TableCell>
            <TableCell className="text-right tabular-nums">{shop.paymentDays}</TableCell>
            <TableCell className="text-right">
              <div className="flex items-center justify-end gap-2">
                {isOverLimit(shop) && <Badge variant="error">Over limit</Badge>}
                <span className="tabular-nums whitespace-nowrap">{formatBdt(shop.due)}</span>
              </div>
            </TableCell>
            <TableCell className="text-right tabular-nums whitespace-nowrap">
              {formatBdt(shop.balance)}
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
