"use client";

import { useState } from "react";
import { Link } from "@/components/navigation/Link";
import { ErrorState } from "@/components/ErrorState";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { Panel } from "@/components/Panel";
import { ProgressBar } from "@/components/ProgressBar";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { formatDate, formatMoment } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { compareMoney, formatMoney, subtractMoney } from "@/lib/money";
import { RecordPaymentModal } from "@/modules/company/invoices/payment/RecordPaymentModal";
import { failureReasons } from "../delivery-words";
import { salesOrderStatusLabels } from "../sales-order-status";
import type { TSalesOrderDetail } from "../sales-orders.types";
import { useDeliveryAttempts } from "../services/sales-orders.service.hooks";
import { SalesOrderSummary } from "./SalesOrderSummary";

type TOrderJourneyProps = {
  order: TSalesOrderDetail;
  base: string;
  canRecordPayment: boolean;
  onCancel?: () => void;
};

export function OrderJourney(props: TOrderJourneyProps) {
  const { order, base, canRecordPayment, onCancel } = props;
  const [isPaying, setPaying] = useState(false);
  const attempts = useDeliveryAttempts(order.id);
  const failed = (attempts.data ?? []).filter((attempt) => attempt.status === "FAILED");
  const latest = attempts.data?.at(-1);
  const invoice = order.invoices.find((item) => item.isCurrent) ?? order.invoices.at(-1);
  const isDelivered = order.status === "DELIVERED" || order.status === "PARTLY_DELIVERED";
  const paid = order.amountPaid;
  const left =
    compareMoney(order.totalAmount, paid) > 0 ? subtractMoney(order.totalAmount, paid) : "0";
  const canPay = canRecordPayment && isDelivered && !!invoice && compareMoney(left, "0") > 0;
  const isPaid = compareMoney(left, "0") === 0;
  const taken = order.items.reduce((sum, item) => sum + (item.quantityAccepted ?? 0), 0);
  const statusLabel = isDelivered
    ? `${order.shop.name} took ${taken === order.pieces ? "all " : ""}${formatCount(taken)}. ${isPaid ? "Paid" : "Still to pay"}`
    : `${salesOrderStatusLabels[order.status]} · ${order.shop.name}`;
  const ending = order.statusHistory.findLast((entry) => entry.toStatus === order.status);
  return (
    <>
      <SalesOrderSummary
        order={order}
        base={base}
        isDelivered={isDelivered}
        broughtBy={isDelivered ? latest?.assignedTo?.name : undefined}
        historyLast={
          isDelivered && !isPaid
            ? `${formatMoney(left)} to collect${order.dueDate ? ` by ${formatDate(order.dueDate)}` : ""}`
            : undefined
        }
        bannerLabel={statusLabel}
        bannerAmount={formatMoney(isDelivered && !isPaid ? left : order.totalAmount)}
        bannerDetail={
          isDelivered && !isPaid
            ? `of ${formatMoney(order.totalAmount)}`
            : `for ${formatCount(order.pieces)} pieces`
        }
      >
        <Panel className="flex flex-col gap-4 p-6">
          <h2 className="text-title-md">
            {isDelivered ? (isPaid ? "Paid" : "Collect the money") : "What now?"}
          </h2>
          {isDelivered ? (
            <>
              <ProgressBar
                label={`${formatMoney(paid)} paid of ${formatMoney(order.totalAmount)}`}
                tone="success"
                className="h-3 bg-warning-soft"
                value={Number(paid)}
                max={Number(order.totalAmount)}
              />
              <dl className="flex flex-col gap-4 text-body-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">Paid</dt>
                  <dd className="font-semibold">{formatMoney(paid)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Still to pay</dt>
                  <dd className="text-title-md">{formatMoney(left)}</dd>
                </div>
                <ShowIf condition={!!order.dueDate && !isPaid}>
                  <div className="flex justify-between">
                    <dt className="text-muted">Last day to pay</dt>
                    <dd className="font-semibold">
                      {order.dueDate ? formatDate(order.dueDate) : ""}
                    </dd>
                  </div>
                </ShowIf>
              </dl>
            </>
          ) : (
            <p className="text-body-sm text-muted">
              {latest?.assignedTo ? `${latest.assignedTo.name} is bringing it` : statusLabel}
            </p>
          )}
          <ShowIf condition={order.status === "CANCELLED" && !!ending?.reason}>
            <p className="text-body-sm text-muted">{ending?.reason}</p>
          </ShowIf>
          {invoice ? (
            <div className="flex justify-between text-body-sm">
              <span className="text-muted">Invoice</span>
              <span className="font-semibold">{invoice.invoiceNumber}</span>
            </div>
          ) : null}
          <div className="flex flex-wrap justify-end gap-2">
            {invoice ? (
              <BaseButton variant="secondary" asChild>
                <Link href={`${base}/invoices/${invoice.id}`}>Invoice</Link>
              </BaseButton>
            ) : null}
            <ShowIf condition={canPay}>
              <BaseButton onClick={() => setPaying(true)}>Record payment</BaseButton>
            </ShowIf>
            <ShowIf condition={!!onCancel}>
              <BaseButton variant="secondary" onClick={onCancel}>
                Cancel order
              </BaseButton>
            </ShowIf>
          </div>
        </Panel>
        {attempts.isPending ? <Skeleton className="h-24 rounded-md" /> : null}
        {attempts.error && !(isApiError(attempts.error) && attempts.error.kind === "forbidden") ? (
          <Panel>
            <ErrorState error={attempts.error} onRetry={() => attempts.refetch()} />
          </Panel>
        ) : null}
        <ShowIf condition={failed.length > 0}>
          <Panel className="p-5">
            <h2 className="text-title-md">Tries that did not work</h2>
            {failed.map((attempt) => (
              <div key={attempt.id} className="border-b border-hairline-soft py-3 last:border-0">
                <p className="font-semibold">
                  Try {attempt.attemptNo}:{" "}
                  {failureReasons[attempt.failureReason ?? ""] ?? "Not delivered"}
                </p>
                <p className="text-body-sm text-muted">
                  {[
                    attempt.assignedTo?.name,
                    attempt.completedAt ? formatMoment(attempt.completedAt) : "",
                    attempt.note,
                  ]
                    .filter(Boolean)
                    .join(", ")}
                </p>
              </div>
            ))}
          </Panel>
        </ShowIf>
      </SalesOrderSummary>
      <RecordPaymentModal
        shopId={order.shop.id}
        salesOrderId={order.id}
        description={
          invoice ? `${order.soNumber}, invoice ${invoice.invoiceNumber}` : order.soNumber
        }
        isOpen={isPaying}
        onClose={() => setPaying(false)}
      />
    </>
  );
}
