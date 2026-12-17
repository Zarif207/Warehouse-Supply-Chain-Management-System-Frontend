"use client";

import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/PageHeader";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { formatBdt } from "@/lib/formatNumber";
import { formatDate } from "@/lib/formatDate";
import { isWholeNumberAtLeast } from "@/lib/validation";
import { getBillDue } from "@/modules/company/shops/shop-ledger";
import type { TShop, TShopBill } from "@/modules/company/shops/shops.types";
import { allocatePayment, getUnpaidBills } from "../payment-allocation";
import {
  type TAllocationMode,
  type TCollector,
  type TPaymentMethod,
  paymentMethods,
} from "../payments.types";
import { ChoiceGroup } from "./ChoiceGroup";
import { CollectorsPanel } from "./CollectorsPanel";

type TRecordPaymentSectionProps = {
  shop: TShop;
  bills: TShopBill[];
  collectors: TCollector[];
  receivedBy: string;
  canConfirm: boolean;
  shopHref: string;
};

type TSaved = { amount: number; method: TPaymentMethod; dueAfter: number; savedOn: string };

const today = "2026-12-17";

export function RecordPaymentSection(props: TRecordPaymentSectionProps) {
  const { shop, bills, collectors: initialCollectors, receivedBy, canConfirm, shopHref } = props;
  const [currentBills, setCurrentBills] = useState(bills);
  const [collectors, setCollectors] = useState(initialCollectors);
  const [saved, setSaved] = useState<TSaved | null>(null);

  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(today);
  const [method, setMethod] = useState<TPaymentMethod>("cash");
  const [mode, setMode] = useState<TAllocationMode>("oldest");
  const unpaid = getUnpaidBills(currentBills);
  const [billId, setBillId] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const due = unpaid.reduce((sum, bill) => sum + getBillDue(bill), 0);
  const chosenBillId = billId || unpaid[0]?.id || "";
  // After saving, the bills already include the payment, so nothing is left to preview.
  const typed = !saved && isWholeNumberAtLeast(amount, 1) ? Number(amount) : 0;
  const allocation = allocatePayment(currentBills, typed, mode, chosenBillId);
  const dueAfter = allocation.rows.reduce((sum, row) => sum + row.dueAfter, 0);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!isWholeNumberAtLeast(amount, 1))
      next.amount = "Enter the amount the shop paid, at least 1.";
    if (!date || date > today) next.date = "Pick today or an earlier date.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setCurrentBills((current) =>
      current.map((bill) => {
        const row = allocation.rows.find((item) => item.bill.id === bill.id);
        return row ? { ...bill, paid: bill.bill - row.dueAfter } : bill;
      }),
    );
    setSaved({ amount: typed, method, dueAfter, savedOn: date });
    setAmount("");
    toast.success("Payment saved", { description: `${formatBdt(typed)} from ${shop.name}` });
  };

  const handleAgain = () => {
    setSaved(null);
    setAmount("");
    setNote("");
    setErrors({});
  };

  const handleConfirm = (collector: TCollector) => {
    setCollectors((current) => current.filter((item) => item.id !== collector.id));
    toast.success("Marked as handed in", {
      description: `${collector.name} · ${formatBdt(collector.amount)}`,
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Record a payment"
        description={`${shop.name} · due ${formatBdt(due)} · the money itself is paid outside StockFlow`}
      />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
        <section className="rounded-md border border-hairline bg-canvas p-6">
          {saved ? (
            <div className="flex flex-col gap-4" role="status">
              <span className="text-body-sm text-muted">
                Saved · {formatDate(saved.savedOn)} · received by {receivedBy}
              </span>
              <h2 className="text-title-md">
                {formatBdt(saved.amount)} by{" "}
                {paymentMethods.find((item) => item.value === saved.method)?.label} recorded.{" "}
                {shop.name} now owes {formatBdt(saved.dueAfter)}.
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
                    inputMode="numeric"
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

              <div className="flex flex-col gap-2">
                <span className="text-title-sm">Use the money for</span>
                {unpaid.length === 0 ? (
                  <p className="text-body-sm text-muted">
                    Nothing is due, so the money stays as this shop&apos;s balance for its next
                    order.
                  </p>
                ) : (
                  <>
                    <ChoiceGroup
                      label="Use the money for"
                      value={mode}
                      options={[
                        { value: "oldest", label: "The oldest unpaid order first" },
                        { value: "one", label: "One order I choose" },
                      ]}
                      onChange={setMode}
                    />
                    {mode === "one" && (
                      <Select
                        aria-label="Order to pay"
                        value={chosenBillId}
                        onChange={(event) => setBillId(event.target.value)}
                      >
                        {unpaid.map((bill) => (
                          <option key={bill.id} value={bill.id}>
                            {bill.orderNumber} · due {formatBdt(getBillDue(bill))}
                          </option>
                        ))}
                      </Select>
                    )}
                  </>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <Label htmlFor="payment-note">Note (optional)</Label>
                <Input
                  id="payment-note"
                  placeholder="For example a bKash transaction ID"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <Button type="submit">Save payment</Button>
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
                <span className="text-muted">{row.bill.orderNumber} due</span>
                <strong className="tabular-nums">
                  {formatBdt(row.dueBefore)}
                  {row.dueAfter !== row.dueBefore && ` → ${formatBdt(row.dueAfter)}`}
                </strong>
              </div>
            ))}
            <div className="flex justify-between gap-3 border-t border-hairline pt-3 text-body-sm">
              <span className="text-muted">Total due</span>
              <strong className="tabular-nums">
                {formatBdt(due)}
                {typed > 0 && ` → ${formatBdt(dueAfter)}`}
              </strong>
            </div>
            {allocation.extra > 0 && (
              <p className="text-body-sm">
                {formatBdt(allocation.extra)} is more than the shop owes. It stays as its balance.
              </p>
            )}
            <p className="text-body-sm text-muted">
              If a shop pays more than it owes, the extra stays as its balance for the next order.
            </p>
          </section>
          <CollectorsPanel
            collectors={collectors}
            canConfirm={canConfirm}
            onConfirm={handleConfirm}
          />
        </aside>
      </div>
    </div>
  );
}
