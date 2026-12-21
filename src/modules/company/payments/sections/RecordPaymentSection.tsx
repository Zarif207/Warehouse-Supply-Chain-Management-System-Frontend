"use client";

import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/PageHeader";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatDate } from "@/lib/formatDate";
import { isApiError, toFieldErrors } from "@/lib/apiError";
import { compareMoney, formatMoney, subtractMoney } from "@/lib/money";
import type { TShop } from "@/modules/company/shops/shops.types";
import { previewAllocation } from "../payment-allocation";
import {
  type TCollectionGroup,
  type TPaymentMethod,
  type TShopLedger,
  paymentMethods,
} from "../payments.types";
import { useRecordPayment } from "../services/payments.service.hooks";
import { ChoiceGroup } from "./ChoiceGroup";
import { CollectorsPanel } from "./CollectorsPanel";

type TRecordPaymentSectionProps = {
  shop: TShop;
  ledger: TShopLedger;
  collections: TCollectionGroup[];
  receivedBy: string;
  canConfirm: boolean;
  shopHref: string;
};

type TSaved = { amount: string; method: TPaymentMethod; savedOn: string };

export function RecordPaymentSection(props: TRecordPaymentSectionProps) {
  const { shop, ledger, collections, receivedBy, canConfirm, shopHref } = props;
  const record = useRecordPayment(shop.id);
  const [saved, setSaved] = useState<TSaved | null>(null);
  const [today] = useState(() => new Date().toISOString().slice(0, 10));
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(today);
  const [method, setMethod] = useState<TPaymentMethod>("CASH");
  const [reference, setReference] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  // One key for each filled form, so a retry after a timeout cannot record the payment twice.
  const [idempotencyKey, setIdempotencyKey] = useState(() => crypto.randomUUID());

  const due = ledger.due;
  const parsed = Number(amount);
  const typed = !saved && parsed > 0 ? parsed.toFixed(2) : "0.00";
  const allocation = previewAllocation(ledger.bills, typed);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!(parsed > 0)) next.amount = "Enter the amount the shop paid, above 0.";
    if (!date || date > today) next.date = "Pick today or an earlier date.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    record.mutate(
      {
        values: {
          amount: parsed.toFixed(2),
          method,
          paidOn: date,
          reference: reference.trim() || null,
        },
        idempotencyKey,
      },
      {
        onSuccess: () => {
          setSaved({ amount: parsed.toFixed(2), method, savedOn: date });
          toast.success("Payment saved", {
            description: `${formatMoney(parsed.toFixed(2))} from ${shop.name}`,
          });
        },
        onError: (error) => {
          const fields = toFieldErrors(error);
          if (Object.keys(fields).length > 0) setErrors(fields);
          else if (isApiError(error)) toast.error(error.message);
          else toast.error("Could not save the payment.");
        },
      },
    );
  };

  const handleAgain = () => {
    setSaved(null);
    setAmount("");
    setReference("");
    setErrors({});
    setIdempotencyKey(crypto.randomUUID());
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Record a payment"
        description={`${shop.name} · due ${formatMoney(due)} · the money itself is paid outside StockFlow`}
      />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
        <section className="rounded-md border border-hairline bg-canvas p-6">
          {saved ? (
            <div className="flex flex-col gap-4" role="status">
              <span className="text-body-sm text-muted">
                Saved · {formatDate(saved.savedOn)} · received by {receivedBy}
              </span>
              <h2 className="text-title-md">
                {formatMoney(saved.amount)} by{" "}
                {paymentMethods.find((item) => item.value === saved.method)?.label} recorded.
              </h2>
              <p className="text-body-sm text-muted">
                The payment is permanent. If it was entered wrongly, add a correcting entry.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild>
                  <Link href={shopHref}>Back to the shop</Link>
                </Button>
                <Button variant="secondary" onClick={handleAgain}>
                  Record another
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <Label htmlFor="payment-amount">Amount (BDT)</Label>
                  <Input
                    id="payment-amount"
                    inputMode="decimal"
                    value={amount}
                    aria-invalid={errors.amount ? true : undefined}
                    onChange={(event) => setAmount(event.target.value)}
                  />
                  <FieldError>{errors.amount}</FieldError>
                </div>
                <div className="flex flex-col gap-1">
                  <Label htmlFor="payment-date">Date</Label>
                  <Input
                    id="payment-date"
                    type="date"
                    max={today}
                    value={date}
                    aria-invalid={errors.date ? true : undefined}
                    onChange={(event) => setDate(event.target.value)}
                  />
                  <FieldError>{errors.date}</FieldError>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-title-sm">Method</span>
                <ChoiceGroup
                  label="Method"
                  value={method}
                  options={paymentMethods}
                  onChange={setMethod}
                />
              </div>

              <p className="text-body-sm text-muted">
                {ledger.bills.some((bill) => compareMoney(bill.totalAmount, bill.amountPaid) === 1)
                  ? "The money pays the oldest unpaid order first."
                  : "Nothing is due, so the money stays as this shop's balance for its next order."}
              </p>

              <div className="flex flex-col gap-1">
                <Label htmlFor="payment-note">Reference (optional)</Label>
                <Input
                  id="payment-note"
                  placeholder="For example a bKash transaction ID"
                  value={reference}
                  onChange={(event) => setReference(event.target.value)}
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <Button type="submit" disabled={record.isPending}>
                  Save payment
                </Button>
                <Button variant="secondary" asChild>
                  <Link href={shopHref}>Cancel</Link>
                </Button>
              </div>
            </form>
          )}
        </section>

        <aside className="flex flex-col gap-6">
          <section className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
            <h2 className="text-title-md">What changes</h2>
            {allocation.rows.map((row) => (
              <div key={row.bill.id} className="flex justify-between gap-3 text-body-sm">
                <span className="text-muted">{row.bill.soNumber} due</span>
                <strong className="tabular-nums">
                  {formatMoney(row.dueBefore)}
                  {row.dueAfter !== row.dueBefore && ` → ${formatMoney(row.dueAfter)}`}
                </strong>
              </div>
            ))}
            <div className="flex justify-between gap-3 border-t border-hairline pt-3 text-body-sm">
              <span className="text-muted">Total due</span>
              <strong className="tabular-nums">
                {formatMoney(due)}
                {compareMoney(typed, "0.00") === 1 && ` → ${formatMoney(getDueAfter(due, typed))}`}
              </strong>
            </div>
            {compareMoney(allocation.extra, "0.00") === 1 && (
              <p className="text-body-sm">
                {formatMoney(allocation.extra)} is more than the shop owes. It stays as its balance.
              </p>
            )}
            <p className="text-body-sm text-muted">
              If a shop pays more than it owes, the extra stays as its balance for the next order.
            </p>
          </section>
          {canConfirm && <CollectorsPanel groups={collections} canConfirm={canConfirm} />}
        </aside>
      </div>
    </div>
  );
}

// The shop's due after this payment; money above the due becomes balance, not negative due.
function getDueAfter(due: string, paid: string) {
  return compareMoney(paid, due) === 1 ? "0.00" : subtractMoney(due, paid);
}
