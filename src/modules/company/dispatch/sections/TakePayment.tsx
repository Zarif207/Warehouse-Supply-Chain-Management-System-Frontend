"use client";

import { useRef, useState } from "react";
import { ShopArt } from "@/components/art/ShopArt";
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
  const due =
    compareMoney(order.totalAmount, order.amountPaid) > 0
      ? subtractMoney(order.totalAmount, order.amountPaid)
      : "0";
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
      onDelivered({
        message,
        invoiceId,
        invoiceNumber:
          order.invoices.find((item) => item.isCurrent)?.invoiceNumber ?? order.soNumber,
        shopName: order.shop.name,
        totalAmount: order.totalAmount,
        owed: stillOwed,
      });
    } catch {
      // The message is shown above the buttons.
    }
  };

  return (
    <div className="grid items-stretch gap-4 lg:grid-cols-2">
      <InvoicePaper
        order={order}
        companyName={activeCompany.name}
        today={today}
        method={method}
        paid={paid}
        stillOwed={stillOwed}
        payUntil={payUntil}
      />
      <Panel className="flex min-w-0 flex-col overflow-hidden">
        <div className="bg-primary text-on-primary">
          <div className="flex items-end justify-between gap-3 px-6 pt-5">
            <div className="pb-5">
              <p className="font-semibold">
                {delivery.assignedTo?.name ?? "Delivery"} takes payment from{" "}
                {order.shop.contactPerson ?? order.shop.name}
              </p>
              <p className="text-display-xl">
                {formatMoney(due)} <span className="text-title-sm">to collect</span>
              </p>
            </div>
            <ShopArt
              className="hidden w-24 sm:block"
              awning="text-primary-soft"
              goods={order.items.map((item) => ({ name: item.product.name, category: null }))}
            />
          </div>
          <div className="road h-4" />
        </div>
        <PaymentChoice
          method={method}
          onMethod={setMethod}
          reference={reference}
          onReference={setReference}
          quick={quick}
          onQuick={choose}
          due={due}
          paid={paid}
          amount={amount}
          onAmount={change}
          amountRef={amountRef}
          amountError={amountError}
        />
        <div className="mt-auto flex flex-col gap-2 border-t border-hairline-soft p-5">
          <FormError message={complete.error?.message ?? ""} />
          <ShowIf condition={!!over}>
            <p className="text-body-sm text-muted">
              {over ? formatMoney(over) : ""} goes to older bills
            </p>
          </ShowIf>
          <div className="flex flex-wrap justify-end gap-3">
            <BaseButton variant="secondary" disabled={complete.isPending} onClick={onNotDelivered}>
              Not delivered
            </BaseButton>
            <BaseButton isLoading={complete.isPending} onClick={() => void deliver()}>
              {takes
                ? `Delivered, ${formatMoney(paid)} paid`
                : amount
                  ? "Delivered, pays later"
                  : "Delivered"}
            </BaseButton>
          </div>
        </div>
      </Panel>
    </div>
  );
}
