import { MoreHorizontal } from "lucide-react";
import { Link } from "@/components/navigation/Link";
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
import { formatMoney } from "@/lib/money";
import { getBalanceDue, hasDue } from "../shop-credit";
import type { TShop } from "../shops.types";
import { ShopStatusBadge } from "./ShopStatusBadge";

type TShopsTableProps = {
  shops: TShop[];
  companySlug: string;
  canEdit: boolean;
  onChangeCredit: (shop: TShop) => void;
};

export function ShopsTable(props: TShopsTableProps) {
  const { shops, companySlug, canEdit, onChangeCredit } = props;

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
                <Link
                  href={`/workspace/${companySlug}/customers/${shop.id}`}
                  className="text-title-sm hover:underline"
                >
                  {shop.name}
                </Link>
                <span className="text-body-sm text-muted">
                  {[shop.area, shop.phone].filter(Boolean).join(" · ")}
                </span>
              </div>
            </TableCell>
            <TableCell>{shop.assignedSr?.name ?? "Not assigned"}</TableCell>
            <TableCell className="text-right tabular-nums whitespace-nowrap">
              {hasDue(shop) ? formatMoney(getBalanceDue(shop)) : formatMoney("0")}
            </TableCell>
            <TableCell className="text-right tabular-nums whitespace-nowrap">
              {formatMoney(shop.creditLimit)}
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {shop.oldestUnpaidDays === null ? "—" : `${shop.oldestUnpaidDays} days ago`}
            </TableCell>
            <TableCell>
              <ShopStatusBadge shop={shop} />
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
                    <DropdownMenuItem onSelect={() => onChangeCredit(shop)}>
                      Change credit limit
                    </DropdownMenuItem>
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
