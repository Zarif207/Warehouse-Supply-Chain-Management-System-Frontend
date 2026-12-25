"use client";

import { useRef, useState } from "react";
import { FormError } from "@/components/form/FormField";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { addDays, formatDate, todayInDhaka } from "@/lib/formatDate";
import { compareMoney, formatMoney, subtractMoney } from "@/lib/money";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TDelivery, TDeliveryOrder, TPaymentMethod } from "../dispatch.types";
import { useCompleteDelivery } from "../services/dispatch.service.hooks";
import type { TDelivered } from "./DeliveredModal";
import { InvoicePaper } from "./InvoicePaper";
import { PaymentChoice, type TQuickAmount } from "./PaymentChoice";

type TTakePaymentProps = {
  delivery: TDelivery;
  order: TDeliveryOrder;
  onNotDelivered: () => void;
  // The page shows the result: saving changes the delivery, which takes this form away.
  onDelivered: (result: TDelivered) => void;
};

const AMOUNT = /^\d{1,10}(\.\d{1,2})?$/;

export function TakePayment(props: TTakePaymentProps) {
  const { delivery, order, onNotDelivered, onDelivered } = props;
  const { activeCompany } = useWorkspaceSession();
  const complete = useCompleteDelivery();
  const [method, setMethod] = useState<TPaymentMethod>("CASH");
  // Empty on purpose: nothing is taken until somebody says so.
  const [amount, setAmount] = useState("");
  const [reference, setReference] = useState("");
  const [isPart, setPart] = useState(false);
  const [amountError, setAmountError] = useState("");
  const amountRef = useRef<HTMLDivElement>(null);
  const attempt = useRef({ body: "", key: "" });

  const typed = amount.replaceAll(",", "");
  const paid = AMOUNT.test(typed) ? typed : "0";
  const due = subtractMoney(order.totalAmount, order.amountPaid);
  const stillOwed = compareMoney(due, paid) > 0 ? subtractMoney(due, paid) : "0.00";
  const over = compareMoney(paid, due) > 0 ? subtractMoney(paid, due) : null;
  const today = todayInDhaka();
  const payUntil = addDays(today, order.shop.paymentTermsDays);
  const owes = compareMoney(stillOwed, "0") > 0;
  const takes = compareMoney(paid, "0") > 0;
  const quick: TQuickAmount | null = !AMOUNT.test(typed)
    ? isPart
      ? "part"
      : null
    : !takes
      ? "nothing"
      : compareMoney(paid, due) === 0
        ? "all"
        : "part";

  const change = (value: string) => {
    setAmount(value);
    setAmountError("");
    complete.reset();
  };

  const choose = (choice: TQuickAmount) => {
    setPart(choice === "part");
    if (choice === "nothing") change("0");
    if (choice === "all") change(due.replace(/\.00$/, ""));
    if (choice === "part") {
      change("");
      amountRef.current?.querySelector("input")?.focus();
    }
  };

  const deliver = async () => {
    if (!AMOUNT.test(typed)) {
      setAmountError(
        typed ? "Write an amount such as 1000" : "Enter what was paid, or choose Nothing",
      );
      amountRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const payment = takes
      ? {
          amount: paid,
          method,
          reference: method === "CASH" ? undefined : reference.trim() || undefined,
        }
      : undefined;
    // The same money sent again keeps its key, so it is booked once.
    const body = JSON.stringify(payment ?? null);
    if (attempt.current.body !== body) attempt.current = { body, key: crypto.randomUUID() };
    const message = `${takes ? `${formatMoney(paid)} taken.` : "Nothing taken now."} ${
      owes
        ? `${formatMoney(stillOwed)} still owed until ${formatDate(payUntil)}.`
        : "Nothing is owed."
    }`;
    const invoiceId = order.invoices.find((item) => item.isCurrent)?.id ?? null;
    try {
      await complete.mutateAsync({
        deliveryId: delivery.id,
        payment,
        idempotencyKey: attempt.current.key,
      });
      onDelivered({ message, invoiceId });
    } catch {
      // The message is shown above the buttons.
    }
  };

  return (
    <>
      <div className="grid items-start gap-5 lg:grid-cols-5">
        <div className="min-w-0 lg:col-span-3">
          <InvoicePaper
            order={order}
            companyName={activeCompany.name}
            today={today}
            method={method}
            amount={amount}
            amountError={amountError}
            amountRef={amountRef}
            onAmount={change}
            stillOwed={stillOwed}
            payUntil={payUntil}
          />
        </div>
        <div className="min-w-0 lg:col-span-2">
          <PaymentChoice
            payer={order.shop.contactPerson ?? order.shop.name}
            method={method}
            onMethod={setMethod}
            reference={reference}
            onReference={setReference}
            quick={quick}
            onQuick={choose}
            due={due}
            paid={paid}
          />
        </div>
      </div>

      <Panel className="sticky bottom-0 z-10 flex flex-col gap-3 p-3 shadow-float sm:px-5">
        <FormError message={complete.error?.message ?? ""} />
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p className="hidden flex-wrap gap-x-5 text-body-sm text-muted sm:flex">
            <span>
              Paid now <strong className="text-ink">{formatMoney(paid)}</strong>
            </span>
            <span>
              Still owed <strong className="text-ink">{formatMoney(stillOwed)}</strong>
            </span>
            <ShowIf condition={owes}>
              <span>until {formatDate(payUntil)}</span>
            </ShowIf>
            {over ? <span>{formatMoney(over)} goes to older bills</span> : null}
          </p>
          <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
            <BaseButton
              variant="secondary"
              size="lg"
              className="max-sm:h-10 max-sm:border-0 max-sm:bg-transparent"
              onClick={onNotDelivered}
            >
              Not delivered
            </BaseButton>
            <BaseButton size="lg" isLoading={complete.isPending} onClick={() => void deliver()}>
              {takes
                ? `Delivered, ${formatMoney(paid)} paid`
                : amount
                  ? "Delivered, pays later"
                  : "Delivered"}
            </BaseButton>
          </div>
        </div>
      </Panel>
    </>
  );
}
