"use client";

import { Check } from "lucide-react";
import { ShopArt } from "@/components/art/ShopArt";
import { useRef, useState, type FormEvent } from "react";
import { FieldRow, FormError, TextField } from "@/components/form/FormField";
import { ChoiceCard } from "@/components/form/ChoiceCard";
import { useDirtyGuard, useDraft } from "@/components/form/useDraft";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import { MODAL_KEYS } from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { isApiError } from "@/lib/apiError";
import { todayInDhaka } from "@/lib/formatDate";
import { addMoney, compareMoney, formatMoney, subtractMoney } from "@/lib/money";
import {
  paymentMethods,
  type TPaymentBody,
  type TPaymentMethod,
  type TPaymentResult,
  type TShopAccount,
} from "../invoices.types";
import { billOpen, isPositive, methodLabels } from "../money";
import { useRecordPayment } from "../services/invoices.service.hooks";
import { Glasses } from "./Glasses";
import { openBills, splitAmount } from "./split";

type TPaymentFormProps = {
  account: TShopAccount;
  salesOrderId?: string;
};

export function PaymentForm(props: TPaymentFormProps) {
  const { salesOrderId } = props;
  const { goTo, requestClose, setDirty } = useMultipageModalSelector();
  const record = useRecordPayment(props.account.shop.id);
  // While saving, the refreshed account already contains this payment; keep showing the one the
  // amount was typed against.
  const [atSubmit, setAtSubmit] = useState<TShopAccount>();
  const isSaving = record.isPending || record.isSuccess;
  const account = isSaving && atSubmit ? atSubmit : props.account;
  const today = todayInDhaka();
  const form = useDraft({
    amount: "",
    method: "CASH" as TPaymentMethod,
    paidOn: today,
    reference: "",
  });
  const [chosenId, setChosenId] = useState(salesOrderId);
  // The same key again only for the very same payment, so a retry cannot save it twice.
  const sent = useRef<{ body: string; key: string }>(undefined);
  useDirtyGuard(form.isDirty && !record.isSuccess, setDirty);

  const amount = form.values.amount.trim().replaceAll(",", "");
  const isAmount = /^\d{1,10}(\.\d{1,2})?$/.test(amount) && Number(amount) > 0;
  const isOverDue = isAmount && compareMoney(amount, account.due) === 1;
  const counted = isAmount && !isOverDue ? amount : "0.00";
  const owesNothing = !isPositive(account.due);
  const bills = openBills(account.bills, chosenId);
  const parts = splitAmount(bills, counted);
  const chosen = bills.find((bill) => bill.id === chosenId);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!isAmount) {
      form.setErrors({ amount: "Enter the amount, such as 400 or 400.50." });
      return;
    }
    if (isOverDue) return;
    const { method, paidOn, reference } = form.values;
    if (!paidOn || paidOn > today) {
      form.setErrors({ paidOn: "Choose today or an earlier day." });
      return;
    }
    const body: TPaymentBody = {
      amount,
      method,
      paidOn,
      reference: reference.trim() || undefined,
      salesOrderId: chosen?.id,
    };
    const text = JSON.stringify(body);
    if (sent.current?.body !== text) sent.current = { body: text, key: crypto.randomUUID() };
    const owedAfter = subtractMoney(account.due, amount);
    setAtSubmit(account);

    record.mutate(
      { body, idempotencyKey: sent.current.key },
      {
        onSuccess: (payment) => {
          setDirty(false);
          goTo(MODAL_KEYS.success, {
            title: `${formatMoney(payment.amount)} saved`,
            message: splitMessage(payment, owedAfter),
            artwork: <PaymentResult payment={payment} account={account} />,
          });
        },
        onError: (error) => {
          if (isApiError(error) && error.code === "PAYMENT_EXCEEDS_DUE") {
            form.setErrors({ amount: "That is more than they owe now." });
            return;
          }
          form.fail(error);
        },
      },
    );
  };

  return (
    <form noValidate onSubmit={submit}>
      <div className="bg-primary text-on-primary">
        <div className="flex items-end justify-between gap-3 px-6 pt-5">
          <div>
            <p className="font-semibold">{account.shop.name} owes</p>
            <p className="text-display-xl">
              {formatMoney(chosen ? billOpen(chosen) : account.due)}{" "}
              {chosen ? <span className="text-body-sm">on {chosen.soNumber}</span> : null}
            </p>
          </div>
          <ShopArt awning="text-primary-soft" className="w-24" />
        </div>
        <div className="road h-4" />
      </div>
      <MultipageModal.Body>
        {owesNothing ? (
          <p className="py-6 text-center text-display-sm">{account.shop.name} owes nothing</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-5">
            <div className="flex min-w-0 flex-col gap-4 sm:col-span-3">
              <TextField
                placeholder="1000"
                label="How much did they pay?"
                unit="BDT"
                inputMode="decimal"
                autoComplete="off"
                value={form.values.amount}
                onChange={(value) => form.set("amount", value)}
                error={isOverDue ? `They owe ${formatMoney(account.due)}` : form.errors.amount}
                hint={`They owe ${formatMoney(account.due)}`}
              />
              <fieldset className="flex flex-col gap-2">
                <legend className="pb-2 text-label font-semibold">How did they pay?</legend>
                <div className="grid grid-cols-2 gap-3">
                  {paymentMethods.map((method) => {
                    return (
                      <ChoiceCard
                        key={method}
                        type="radio"
                        name="method"
                        title={methodLabels[method]}
                        isChosen={form.values.method === method}
                        onChoose={() => form.set("method", method)}
                      />
                    );
                  })}
                </div>
              </fieldset>
            </div>

            <div className="flex min-w-0 flex-col gap-3 rounded-md bg-canvas p-3 shadow-card sm:col-span-2 sm:col-start-4 sm:row-span-2 sm:row-start-1">
              <ShowIf condition={bills.length > 0}>
                <div className="text-center">
                  <p className="text-title-sm">
                    {isPositive(counted) ? formatMoney(counted) : "The money"} fills{" "}
                    {chosen ? chosen.soNumber : "the oldest order"} first
                  </p>
                  <ShowIf condition={bills.length > 1}>
                    <p className="text-body-sm text-muted">Tap another order to start there</p>
                  </ShowIf>
                </div>
                <Glasses
                  bills={bills}
                  parts={parts}
                  hasAmount={isPositive(counted)}
                  chosenId={chosen?.id}
                  onChoose={setChosenId}
                />
              </ShowIf>
              <ShowIf condition={isPositive(account.openingDue)}>
                <p className="text-body-sm text-muted">
                  {formatMoney(account.openingDue)} from before StockFlow is paid after these
                  orders.
                </p>
              </ShowIf>
              <p className="flex justify-between gap-3 mt-auto border-t border-hairline-soft pt-3 text-body-sm">
                <span>Owes after that</span>
                <span className="font-semibold tabular-nums">
                  {formatMoney(subtractMoney(account.due, counted))}
                </span>
              </p>{" "}
            </div>

            <div className="flex min-w-0 flex-col gap-4 sm:col-span-3">
              <FieldRow>
                <TextField
                  label="Paid on"
                  type="date"
                  max={today}
                  value={form.values.paidOn}
                  onChange={(value) => form.set("paidOn", value)}
                  error={form.errors.paidOn}
                />
                <TextField
                  label="Reference"
                  isOptional
                  maxLength={120}
                  placeholder="bKash transaction ID"
                  value={form.values.reference}
                  onChange={(value) => form.set("reference", value)}
                  error={form.errors.reference}
                />
              </FieldRow>
            </div>
          </div>
        )}
        <p className="text-body-sm text-muted">StockFlow only writes the payment down.</p>
        <FormError message={form.formError} />
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={requestClose}>
          Cancel
        </BaseButton>
        <BaseButton type="submit" isLoading={record.isPending} disabled={owesNothing}>
          Save payment
        </BaseButton>
      </MultipageModal.Footer>
    </form>
  );
}

// Says how the money was split over the orders.
function splitMessage(payment: TPaymentResult, owedAfter: string) {
  const parts = payment.allocations.map(
    (part) => `${formatMoney(part.amount)} to ${part.salesOrder.soNumber}`,
  );
  const older = subtractMoney(
    payment.amount,
    addMoney("0.00", ...payment.allocations.map((part) => part.amount)),
  );
  if (isPositive(older)) parts.push(`${formatMoney(older)} to the due from before StockFlow`);
  return `${parts.join(", ")}. ${payment.shop.name} now owes ${formatMoney(owedAfter)}.`;
}

function PaymentResult(props: { payment: TPaymentResult; account: TShopAccount }) {
  const { payment, account } = props;
  return (
    <div className="flex w-full flex-col gap-4 text-left">
      <div className="flex items-center gap-3 rounded-md p-3 shadow-card">
        <ShopArt awning="text-primary" className="w-20" />
        <div className="flex-1">
          <p className="font-semibold">{payment.shop.name}</p>
          <p className="text-caption-sm text-muted">
            {payment.allocations.length === 1 ? "1 order" : `${payment.allocations.length} orders`}{" "}
            received payment
          </p>
        </div>
        <span className="rounded-full bg-success p-2 text-canvas">
          <Check className="size-4" />
        </span>
      </div>
      <div className="flex flex-col gap-2 rounded-md p-3 shadow-card">
        {payment.allocations.map((part) => {
          const bill = account.bills.find((bill) => bill.id === part.salesOrder.id);
          const total = bill?.totalAmount ?? part.amount;
          const paid = bill ? addMoney(bill.amountPaid, part.amount) : part.amount;
          const left = subtractMoney(total, paid);
          const full = !isPositive(left);
          return (
            <div
              key={part.salesOrder.id}
              className="grid grid-cols-3 items-center gap-2 rounded-md bg-success-soft p-3"
            >
              <div>
                <p className="font-semibold">{part.salesOrder.soNumber}</p>
                <p className="text-caption-sm text-muted">{payment.shop.name}</p>
              </div>
              <div
                role="img"
                aria-label={`${formatMoney(paid)} paid`}
                className="h-2 overflow-hidden rounded-full bg-warning-soft"
              >
                <div
                  className="h-full bg-success"
                  style={{
                    width: `${Math.min(100, (Number(paid) / Math.max(1, Number(total))) * 100)}%`,
                  }}
                />
              </div>
              <div className="text-right">
                <p className="font-semibold">{formatMoney(full ? total : part.amount)}</p>
                <p className="text-caption-sm text-success">
                  {full ? "Paid" : `${formatMoney(left)} left`}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
