import { useState } from "react";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { StatusPill } from "@/components/status/StatusPill";
import { cn } from "@/lib/cn";
import { formatDayMonth, todayInDhaka } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import type { TShopBill, TShopPayment } from "../invoices.types";
import {
  billOpen,
  dhakaDay,
  isPositive,
  payByLine,
  methodLabels,
  paymentsForOrder,
} from "../money";

type TLedgerBillsProps = {
  base: string;
  bills: TShopBill[];
  payments: TShopPayment[];
  onOpenPayment: (payment: TShopPayment) => void;
};

const PAID_SHOWN = 3;

export function LedgerBills(props: TLedgerBillsProps) {
  const { base, bills, payments, onOpenPayment } = props;
  const [showsAllPaid, setShowsAllPaid] = useState(false);
  // The server sends the newest delivery first.
  const open = bills.filter((bill) => isPositive(billOpen(bill))).reverse();
  const paid = bills.filter((bill) => !isPositive(billOpen(bill)));
  const today = todayInDhaka();

  return (
    <>
      <Panel className="flex flex-col gap-4 p-5 sm:p-6">
        <h2 className="text-display-sm">Still open</h2>
        <NoResultFoundWrapper
          data={open}
          fallback={<p className="text-body-sm text-muted">Nothing is open.</p>}
        >
          <ul className="flex flex-col gap-4">
            {open.map((bill) => {
              const due = payByLine(bill, today);
              return (
                <li key={bill.id} className="rounded-md p-4 shadow-card">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <BillLink base={base} bill={bill} />
                      <p className="text-body-sm text-muted">
                        {deliveredText(bill)},{" "}
                        <span className={cn(due.isLate && "text-error-strong")}>{due.text}</span>
                      </p>
                    </div>
                    <div className="ml-auto text-right tabular-nums">
                      <p className="text-title-md font-semibold">
                        {formatMoney(billOpen(bill))} open
                      </p>
                      <p className="text-caption-sm text-muted">
                        of {formatMoney(bill.totalAmount)}
                      </p>
                    </div>
                  </div>
                  <PaymentsBar bill={bill} payments={payments} onOpenPayment={onOpenPayment} />
                  <p className="mt-3 text-caption-sm text-muted">
                    Press a payment to see how it came in.
                  </p>
                </li>
              );
            })}
          </ul>
        </NoResultFoundWrapper>
      </Panel>

      <ShowIf condition={paid.length > 0}>
        <Panel className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-display-sm">Paid</h2>
            <ShowIf condition={paid.length > PAID_SHOWN}>
              <BaseButton
                variant="secondary"
                size="sm"
                data-print="skip"
                onClick={() => setShowsAllPaid((shown) => !shown)}
              >
                {showsAllPaid ? "Show less" : `Show all ${paid.length}`}
              </BaseButton>
            </ShowIf>
          </div>
          <SmoothResizeWrapper>
            <ul className="divide-y divide-hairline">
              {paid.slice(0, showsAllPaid ? paid.length : PAID_SHOWN).map((bill) => (
                <li key={bill.id} className="py-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <BillLink base={base} bill={bill} />
                      <p className="text-body-sm text-muted">{deliveredText(bill)}</p>
                    </div>
                    <div className="ml-auto flex items-center gap-3">
                      <span className="text-title-sm font-semibold tabular-nums">
                        {formatMoney(bill.totalAmount)}
                      </span>
                      <StatusPill tone="done">Paid</StatusPill>
                    </div>
                  </div>
                  <PaymentsBar bill={bill} payments={payments} onOpenPayment={onOpenPayment} />
                </li>
              ))}
            </ul>
          </SmoothResizeWrapper>
        </Panel>
      </ShowIf>
    </>
  );
}

function BillLink(props: { base: string; bill: TShopBill }) {
  const { base, bill } = props;
  return (
    <Link href={`${base}/sales-orders/${bill.id}`} className="text-title-md underline">
      {bill.soNumber}
    </Link>
  );
}

// One order's payments as a bar, each part as wide as its share; what is still open comes last.
function PaymentsBar(props: {
  bill: TShopBill;
  payments: TShopPayment[];
  onOpenPayment: (payment: TShopPayment) => void;
}) {
  const { bill, payments, onOpenPayment } = props;
  const open = billOpen(bill);

  return (
    <div className="mt-3 flex gap-0.5 overflow-x-auto rounded-md text-caption-sm font-semibold tabular-nums sm:whitespace-nowrap">
      {paymentsOf(bill, payments).map(({ payment, amount }) => (
        <button
          key={payment.id}
          type="button"
          onClick={() => onOpenPayment(payment)}
          className="min-h-11 min-w-32 basis-0 cursor-pointer bg-success-soft px-3 py-2 text-success hover:underline"
          style={{ flexGrow: Number(amount) }}
        >
          {formatDayMonth(payment.paidOn)}, {formatMoney(amount)}, {methodLabels[payment.method]}
        </button>
      ))}
      <ShowIf condition={isPositive(open)}>
        <span
          className="flex min-h-11 min-w-32 basis-0 items-center justify-center bg-warning-soft px-3 py-2 text-warning"
          style={{ flexGrow: Number(open) }}
        >
          {formatMoney(open)} open
        </span>
      </ShowIf>
    </div>
  );
}

function deliveredText(bill: TShopBill) {
  if (!bill.deliveredAt) return "Delivered";
  return `Delivered ${formatDayMonth(dhakaDay(bill.deliveredAt))}`;
}

// The money that went to one bill, oldest first. A payment that was taken back, and the one that
// takes it back, are left out.
function paymentsOf(bill: TShopBill, payments: TShopPayment[]) {
  const takenBack = new Set(payments.map((payment) => payment.reversesPaymentId));
  return paymentsForOrder(
    payments.filter((payment) => payment.reversesPaymentId === null && !takenBack.has(payment.id)),
    bill.id,
  );
}
