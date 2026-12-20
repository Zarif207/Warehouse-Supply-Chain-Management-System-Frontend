import { Boxes } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/formatDate";
import { formatBdt, formatCount } from "@/lib/formatNumber";
import { isExpired } from "../opening-balances-form";
import type { TOpeningGoods } from "../opening-balances.types";
import { EntryState } from "./EntryState";

type TGoodsTableProps = {
  goods: TOpeningGoods[];
  today: string;
  onRemove: (id: string) => void;
};

export function GoodsTable(props: TGoodsTableProps) {
  const { goods, today, onRemove } = props;

  if (goods.length === 0) {
    return (
      <EmptyState
        icon={Boxes}
        title="No goods yet"
        description="Walk along your shelves and add what is on each one."
      />
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Product</TableHead>
          <TableHead>Warehouse and shelf</TableHead>
          <TableHead>Batch and expiry</TableHead>
          <TableHead className="text-right">Pieces</TableHead>
          <TableHead className="text-right">Buying price</TableHead>
          <TableHead className="text-right">Value</TableHead>
          <TableHead>State</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {goods.map((item) => (
          <TableRow key={item.id}>
            <TableCell className="min-w-40 text-title-sm">{item.productName}</TableCell>
            <TableCell className="whitespace-nowrap">
              {item.warehouseName}
              <span className="block text-muted">{item.shelf}</span>
            </TableCell>
            <TableCell className="whitespace-nowrap">
              {item.batch ? (
                <>
                  {item.batch}
                  <span className="block text-muted">{formatDate(item.expiresOn)}</span>
                  {isExpired(item, today) && (
                    <Badge variant="error">Expired · goes to quarantine</Badge>
                  )}
                </>
              ) : (
                "No batch"
              )}
            </TableCell>
            <TableCell className="text-right">{formatCount(item.quantity)}</TableCell>
            <TableCell className="text-right whitespace-nowrap">
              BDT {formatCount(item.buyingPrice)}
            </TableCell>
            <TableCell className="text-right whitespace-nowrap">
              {formatBdt(item.quantity * item.buyingPrice)}
            </TableCell>
            <TableCell>
              <EntryState
                state={item.state}
                name={`${item.productName}, ${item.shelf}`}
                onRemove={() => onRemove(item.id)}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
