import type { ReactNode } from "react";
import { Link } from "@/components/navigation/Link";
import { StatCard } from "@/components/StatCard";
import { Badge } from "@/components/ui/badge";
import { formatBdt } from "@/lib/formatNumber";
import { formatOrderDate } from "@/modules/company/purchase-orders/purchase-order-status";
import { canChangeDate, getCompanyBalances, needsAnswer } from "../../portal-orders";
import type { TPortalDebitNote, TPortalOrder } from "../../portal.types";

type TPortalDashboardSectionProps = {
  orders: TPortalOrder[];
  debitNotes: TPortalDebitNote[];
  companies: string[];
  today: string;
};

export function PortalDashboardSection(props: TPortalDashboardSectionProps) {
  const { orders, debitNotes, companies, today } = props;

  const toAnswer = orders.filter(needsAnswer);
  const upcoming = orders
    .filter(canChangeDate)
    .sort((first, second) => first.expectedOn.localeCompare(second.expectedOn));
  const balances = getCompanyBalances(orders, debitNotes, companies);
  const totalDue = balances.reduce((sum, balance) => sum + balance.due, 0);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          label="New orders"
          value={String(toAnswer.length)}
          hint={toAnswer.length === 0 ? "Nothing waits for your answer" : "Waiting for your answer"}
          href="/portal/purchase-orders?status=approved"
          isProblem={toAnswer.length > 0}
        />
        <StatCard
          label="Upcoming deliveries"
          value={String(upcoming.length)}
          hint={
            upcoming[0] ? `Next: ${formatOrderDate(upcoming[0].expectedOn)}` : "No delivery planned"
          }
          href="/portal/purchase-orders?status=accepted"
        />
        <StatCard
          label="Payments due to you"
          value={formatBdt(totalDue)}
          hint={`From ${balances.filter((balance) => balance.due > 0).length} of ${companies.length} companies`}
          href="/portal/payments"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="flex min-w-0 flex-col gap-3" aria-labelledby="answer-heading">
          <h2 id="answer-heading" className="text-title-md">
            Orders waiting for your answer
          </h2>
          {toAnswer.length === 0 ? (
            <p className="rounded-md border border-hairline bg-canvas p-6 text-body-sm text-muted">
              You have answered every order.
            </p>
          ) : (
            <ul className="divide-y divide-hairline rounded-md border border-hairline bg-canvas">
              {toAnswer.map((order) => (
                <OrderRow
                  key={order.id}
                  order={order}
                  detail={`expected ${formatOrderDate(order.expectedOn)}`}
                >
                  <Badge variant="primary">Answer now</Badge>
                </OrderRow>
              ))}
            </ul>
          )}
        </section>

        <section className="flex min-w-0 flex-col gap-3" aria-labelledby="delivery-heading">
          <h2 id="delivery-heading" className="text-title-md">
            Upcoming delivery dates
          </h2>
          {upcoming.length === 0 ? (
            <p className="rounded-md border border-hairline bg-canvas p-6 text-body-sm text-muted">
              No accepted order is waiting for goods.
            </p>
          ) : (
            <ul className="divide-y divide-hairline rounded-md border border-hairline bg-canvas">
              {upcoming.map((order) => (
                <OrderRow key={order.id} order={order} detail={`to ${order.warehouseName}`}>
                  <span className="flex flex-col items-end text-body-sm">
                    <span className="tabular-nums">{formatOrderDate(order.expectedOn)}</span>
                    {order.expectedOn < today && (
                      <span className="text-error-strong">Past the date</span>
                    )}
                  </span>
                </OrderRow>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="flex flex-col gap-3" aria-labelledby="due-heading">
        <h2 id="due-heading" className="text-title-md">
          Payments due, by company
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {balances.map((balance) => (
            <li
              key={balance.companyName}
              className="flex items-center justify-between gap-3 rounded-md border border-hairline bg-canvas p-6"
            >
              <span className="flex flex-col">
                <span className="text-title-sm">{balance.companyName}</span>
                <span className="text-body-sm text-muted">Paid {formatBdt(balance.paid)}</span>
              </span>
              <strong className="text-title-md tabular-nums">{formatBdt(balance.due)}</strong>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

type TOrderRowProps = {
  order: TPortalOrder;
  detail: string;
  children: ReactNode;
};

function OrderRow(props: TOrderRowProps) {
  const { order, detail, children } = props;

  return (
    <li className="flex items-center justify-between gap-3 p-4">
      <div className="flex min-w-0 flex-col">
        <Link
          href={`/portal/purchase-orders/${order.id}`}
          className="text-title-sm hover:underline"
        >
          {order.number} · {order.companyName}
        </Link>
        <span className="text-body-sm text-muted">{detail}</span>
      </div>
      {children}
    </li>
  );
}
