import { Link } from "@/components/navigation/Link";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatBdt } from "@/lib/formatNumber";
import { getOrderOwed } from "@/modules/company/purchase-orders/purchase-order-status";
import { getCompanyBalances, getOrderDue } from "../../portal-orders";
import type { TPortalDebitNote, TPortalOrder } from "../../portal.types";

type TPortalPaymentsSectionProps = {
  orders: TPortalOrder[];
  debitNotes: TPortalDebitNote[];
  companies: string[];
  supplierName: string;
};

export function PortalPaymentsSection(props: TPortalPaymentsSectionProps) {
  const { orders, debitNotes, companies, supplierName } = props;
  const balances = getCompanyBalances(orders, debitNotes, companies);

  return (
    <div className="flex flex-col gap-8">
      {balances.map((balance) => {
        const companyOrders = orders.filter(
          (order) => order.companyName === balance.companyName && getOrderOwed(order) > 0,
        );
        const companyNotes = debitNotes.filter((note) => note.companyName === balance.companyName);

        return (
          <section
            key={balance.companyName}
            className="flex flex-col gap-4"
            aria-labelledby={`pay-${balance.companyName}`}
          >
            <h2 id={`pay-${balance.companyName}`} className="text-title-md">
              {balance.companyName}
            </h2>
            <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <Figure label="Good pieces × price" value={formatBdt(balance.goodValue)} />
              <Figure label="Debit notes" value={`−${formatBdt(balance.debitNotes)}`} />
              <Figure label="Paid" value={`−${formatBdt(balance.paid)}`} />
              <Figure
                label="Due to you"
                value={formatBdt(balance.due)}
                isProblem={balance.due > 0}
              />
            </dl>

            <div className="rounded-md border border-hairline bg-canvas">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order</TableHead>
                    <TableHead className="text-right">Good</TableHead>
                    <TableHead className="text-right">Damaged</TableHead>
                    <TableHead className="text-right">Value of good pieces</TableHead>
                    <TableHead className="text-right">Paid</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {companyOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell>
                        <Link
                          href={`/portal/purchase-orders/${order.id}`}
                          className="hover:underline"
                        >
                          {order.number}
                        </Link>
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {order.lines.reduce((sum, line) => sum + line.good, 0)}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {order.lines.reduce((sum, line) => sum + line.damaged, 0)}
                      </TableCell>
                      <TableCell className="text-right tabular-nums whitespace-nowrap">
                        {formatBdt(getOrderOwed(order))}
                      </TableCell>
                      <TableCell className="text-right tabular-nums whitespace-nowrap">
                        {getOrderDue(order) === 0 ? (
                          <Badge variant="neutral">Paid</Badge>
                        ) : (
                          formatBdt(order.paid)
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {companyNotes.map((note) => (
              <p
                key={note.id}
                className="rounded-md border border-hairline bg-surface-soft p-4 text-body-sm"
              >
                <strong>{note.number}</strong> · Debit note · {note.text} · {formatBdt(note.amount)}
              </p>
            ))}
          </section>
        );
      })}
      <p className="text-body-sm text-muted">
        Payments to {supplierName} are made outside StockFlow. Each company records what it paid.
      </p>
    </div>
  );
}

type TFigureProps = { label: string; value: string; isProblem?: boolean };

function Figure(props: TFigureProps) {
  const { label, value, isProblem = false } = props;

  return (
    <div className="flex flex-col gap-2 rounded-md border border-hairline bg-canvas p-6">
      <dt className="text-caption text-muted">{label}</dt>
      <dd className={isProblem ? "text-display-md text-error-strong" : "text-display-md"}>
        {value}
      </dd>
    </div>
  );
}
