import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import { getBillDue } from "@/modules/company/payments/payment-allocation";
import type { TShopBill } from "@/modules/company/payments/payments.types";

type TShopBillsTableProps = {
  bills: TShopBill[];
  totalDue: string;
  openingDue: string;
};

// F3: three payment states are stored; Overdue is derived from `isOverdue`.
function getBillLabel(bill: TShopBill) {
  if (bill.paymentStatus !== "PAID" && bill.isOverdue) return "Overdue";
  return { UNPAID: "Unpaid", PARTLY_PAID: "Partly paid", PAID: "Paid" }[bill.paymentStatus];
}

export function ShopBillsTable(props: TShopBillsTableProps) {
  const { bills, totalDue, openingDue } = props;
  const hasOpeningDue = openingDue !== "0.00";

  return (
    <section className="flex flex-col gap-3" aria-labelledby="bills-heading">
      <h2 id="bills-heading" className="text-title-md">
        Orders and bills
      </h2>
      <div className="rounded-md border border-hairline bg-canvas">
        {bills.length === 0 && !hasOpeningDue ? (
          <p className="p-6 text-body-sm text-muted">This shop has no bills yet.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order</TableHead>
                <TableHead className="text-right">Bill</TableHead>
                <TableHead className="text-right">Paid</TableHead>
                <TableHead className="text-right">Due</TableHead>
                <TableHead>Payment</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bills.map((bill) => (
                <TableRow key={bill.id}>
                  <TableCell>
                    {bill.soNumber}
                    {bill.deliveredAt && ` · ${formatDate(bill.deliveredAt.slice(0, 10))}`}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatMoney(bill.totalAmount)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatMoney(bill.amountPaid)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatMoney(getBillDue(bill))}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        bill.isOverdue && bill.paymentStatus !== "PAID" ? "error" : "neutral"
                      }
                      className={cn(bill.paymentStatus === "PAID" && "text-muted")}
                    >
                      {getBillLabel(bill)}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
              {hasOpeningDue && (
                <TableRow>
                  <TableCell>Opening due (from before StockFlow)</TableCell>
                  <TableCell />
                  <TableCell />
                  <TableCell className="text-right tabular-nums">
                    {formatMoney(openingDue)}
                  </TableCell>
                  <TableCell />
                </TableRow>
              )}
              <TableRow>
                <TableCell className="text-title-sm">Total</TableCell>
                <TableCell />
                <TableCell />
                <TableCell className="text-right text-title-sm tabular-nums">
                  {formatMoney(totalDue)}
                </TableCell>
                <TableCell />
              </TableRow>
            </TableBody>
          </Table>
        )}
      </div>
    </section>
  );
}
