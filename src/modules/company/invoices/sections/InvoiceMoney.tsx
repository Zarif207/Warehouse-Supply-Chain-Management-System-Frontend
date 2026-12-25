import { Banknote, Check, Clock, FileText, type LucideIcon } from "lucide-react";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { formatDayMonth, formatMoment, formatWeekday, todayInDhaka } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import type { TInvoiceDetail, TOrderMoney, TShopPayment } from "../invoices.types";
import {
  daysBetween,
  isClosedOrder,
  isDelivered,
  isPositive,
  openAmount,
  paidHow,
  paymentsForOrder,
  plural,
} from "../money";

// Why no money is owed for an order.
const closedReasons: Record<string, string> = {
  CANCELLED: "This order was cancelled.",
  RETURNED: "The goods came back.",
  DELIVERY_FAILED: "The delivery failed, so the shop has nothing to pay yet.",
};

type TStillToPayProps = {
  invoice: TInvoiceDetail;
  order: TOrderMoney;
};

export function StillToPay(props: TStillToPayProps) {
  const { invoice, order } = props;
  const reason = closedReasons[order.status];

  if (reason) {
    return (
      <Panel className="flex flex-col gap-1 p-5 sm:p-6">
        <p className="text-display-md">Nothing to pay</p>
        <p className="text-body-sm text-muted">{reason}</p>
      </Panel>
    );
  }

  const paid = order.amountPaid;
  const open = openAmount(order.totalAmount, paid);
  const due = dueText(invoice, order, open);

  return (
    <Panel className="flex flex-col gap-5 p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-body-sm text-muted">Still to pay</p>
          <p className="text-display-xl tabular-nums">{formatMoney(open)}</p>
        </div>
        <div className="ml-auto text-right">
          <p className="text-body-sm text-muted">{due.top}</p>
          <p className={cn("text-title-md", due.isLate && "text-error-strong")}>{due.bottom}</p>
        </div>
      </div>
      <div className="flex overflow-hidden rounded-md border border-ink text-body-sm font-semibold tabular-nums">
        <ShowIf condition={isPositive(paid)}>
          <span
            className="flex h-12 min-w-28 basis-0 items-center justify-center bg-ink px-3 whitespace-nowrap text-canvas"
            // Each part is as wide as its share of the total.
            style={{ flexGrow: Number(paid) }}
          >
            {formatMoney(paid)} paid
          </span>
        </ShowIf>
        <ShowIf condition={isPositive(open)}>
          <span
            className="flex h-12 min-w-28 basis-0 items-center justify-center px-3 whitespace-nowrap"
            style={{ flexGrow: Number(open) }}
          >
            {formatMoney(open)} open
          </span>
        </ShowIf>
      </div>
    </Panel>
  );
}

function dueText(invoice: TInvoiceDetail, order: TOrderMoney, open: string) {
  if (!isPositive(open)) return { top: "Nothing open", bottom: "Paid in full", isLate: false };
  if (!isDelivered(order.status) || !order.dueDate) {
    return {
      top: "Pay day is set at delivery",
      bottom: `${plural(invoice.paymentTermsDays, "day")} after delivery`,
      isLate: false,
    };
  }
  const days = daysBetween(todayInDhaka(), order.dueDate.slice(0, 10));
  const day = formatWeekday(order.dueDate);
  if (days < 0) {
    return { top: `Was due ${day}`, bottom: `${plural(-days, "day")} late`, isLate: true };
  }
  if (days === 0) return { top: day, bottom: "Pay today", isLate: false };
  return { top: `${plural(days, "day")} left`, bottom: `Until ${day}`, isLate: false };
}

type TMoneyHistoryProps = {
  invoice: TInvoiceDetail;
  order: TOrderMoney;
  payments: TShopPayment[] | undefined;
  error: unknown;
  onRetry: () => void;
};

export function MoneyHistory(props: TMoneyHistoryProps) {
  const { invoice, order, payments, error, onRetry } = props;
  const today = todayInDhaka();
  const packedBy = order.statusHistory.find((step) => step.toStatus === "PACKED")?.changedBy;
  const open = openAmount(order.totalAmount, order.amountPaid);
  const forThisOrder = paymentsForOrder(payments ?? [], order.id);
  const isDenied = isApiError(error) && (error.kind === "forbidden" || error.kind === "not-found");

  return (
    <Panel className="p-5 sm:p-6">
      <h2 className="border-b border-hairline pb-4 text-display-sm">
        What happened with the money
      </h2>
      <ul className="divide-y divide-hairline">
        <HistoryRow
          icon={FileText}
          tone="bg-surface-strong text-ink"
          title={invoice.revisionNo > 1 ? "Revised invoice made" : "Invoice made"}
          note={`${formatMoment(invoice.createdAt)}${
            packedBy ? `, when ${packedBy.name} packed the order` : ""
          }`}
          amount={formatMoney(invoice.totalAmount)}
        />
        {error ? (
          <li className="flex flex-wrap items-center justify-between gap-3 py-4" role="alert">
            <p className="text-body-sm text-muted">
              {isDenied
                ? "You cannot see this shop's payments."
                : "We could not load the payments."}
            </p>
            <ShowIf condition={!isDenied}>
              <BaseButton variant="secondary" size="sm" onClick={onRetry}>
                Try again
              </BaseButton>
            </ShowIf>
          </li>
        ) : (
          <CustomSuspense
            isLoading={payments === undefined}
            fallback={
              <li className="py-4" aria-busy="true" aria-label="Loading payments">
                <Skeleton className="h-11 w-full" />
              </li>
            }
          >
            {forThisOrder.map(({ payment, amount }) => {
              const isReversal = payment.reversesPaymentId !== null;
              const day = payment.paidOn === today ? "Today" : formatDayMonth(payment.paidOn);
              const taker = payment.deliveryId
                ? `taken by ${payment.receivedBy.name} at the door`
                : `taken by ${payment.receivedBy.name}`;
              const holder =
                payment.collectionStatus === "WITH_COLLECTOR"
                  ? `. Still with ${payment.receivedBy.name}`
                  : "";
              return (
                <HistoryRow
                  key={payment.id}
                  icon={Banknote}
                  tone="bg-success-soft text-success"
                  title={isReversal ? "Payment taken back" : paidHow(payment.method)}
                  note={`${day}, ${taker}${holder}`}
                  amount={`${isReversal ? "+" : "−"} ${formatMoney(amount.replace("-", ""))}`}
                />
              );
            })}
          </CustomSuspense>
        )}
        <ShowIf condition={!isClosedOrder(order.status)}>
          {isPositive(open) ? (
            <HistoryRow
              icon={Clock}
              tone="bg-warning-soft text-warning"
              title="Open"
              note={
                isDelivered(order.status)
                  ? `${order.shop.name} can pay it in one or more parts`
                  : "Owed from the delivery on"
              }
              amount={formatMoney(open)}
            />
          ) : (
            <HistoryRow
              icon={Check}
              tone="bg-success-soft text-success"
              title="Closed"
              note="Nothing left to pay"
              amount={formatMoney("0.00")}
            />
          )}
        </ShowIf>
      </ul>
    </Panel>
  );
}

type THistoryRowProps = {
  icon: LucideIcon;
  tone: string;
  title: string;
  note: string;
  amount: string;
};

function HistoryRow(props: THistoryRowProps) {
  const { icon: Icon, tone, title, note, amount } = props;
  return (
    <li className="flex items-center gap-4 py-4">
      <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-full", tone)}>
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-title-sm">{title}</p>
        <p className="text-body-sm break-words text-muted">{note}</p>
      </div>
      <span className="shrink-0 text-title-sm font-semibold tabular-nums">{amount}</span>
    </li>
  );
}
