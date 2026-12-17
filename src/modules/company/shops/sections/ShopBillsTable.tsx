import { formatBdt } from "@/lib/formatNumber";
import { formatDate } from "@/lib/formatDate";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getBillDue } from "../shop-ledger";
import type { TShopBill } from "../shops.types";

type TShopBillsTableProps = {
  bills: TShopBill[];
  totalDue: number;
};

export function ShopBillsTable(props: TShopBillsTableProps) {
  const { bills, totalDue } = props;

  return (
    <section className="flex flex-col gap-3" aria-labelledby="bills-heading">
      <h2 id="bills-heading" className="text-title-md">
        Orders and bills
      </h2>
      <div className="rounded-md border border-hairline bg-canvas">
        {bills.length === 0 ? (
          <p className="p-6 text-body-sm text-muted">This shop has no bills yet.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order</TableHead>
                <TableHead className="text-right">Bill</TableHead>
                <TableHead className="text-right">Paid</TableHead>
                <TableHead className="text-right">Due</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bills.map((bill) => (
                <TableRow key={bill.id}>
                  <TableCell>
                    {bill.orderNumber} · {formatDate(bill.date)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{formatBdt(bill.bill)}</TableCell>
                  <TableCell className="text-right tabular-nums">{formatBdt(bill.paid)}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatBdt(getBillDue(bill))}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell className="text-title-sm">Total</TableCell>
                <TableCell />
                <TableCell />
                <TableCell className="text-right text-title-sm tabular-nums">
                  {formatBdt(totalDue)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        )}
      </div>
    </section>
  );
}
