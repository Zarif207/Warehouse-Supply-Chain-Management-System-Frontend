"use client";

import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { formatMoney, subtractMoney } from "@/lib/money";
import { formatDate } from "@/lib/formatDate";
import { getBalanceDue, hasAdvance, hasDue, isOverLimit } from "../shop-credit";
import { ReasonDialog } from "@/components/ReasonDialog";
import {
  collectionStatusLabels,
  type TShopLedger,
} from "@/modules/company/payments/payments.types";
import { useReversePayment } from "@/modules/company/payments/services/payments.service.hooks";
import type { TShop } from "../shops.types";
import { CreditTermsDialog } from "./CreditTermsDialog";
import { ShopBillsTable } from "./ShopBillsTable";
import { ShopStatusBadge } from "./ShopStatusBadge";

type TShopDetailsSectionProps = {
  shop: TShop;
  ledger: TShopLedger;
  companySlug: string;
  canEdit: boolean;
  // Only the owner and managers reverse a payment.
  canReverse: boolean;
};

export function ShopDetailsSection(props: TShopDetailsSectionProps) {
  const { shop, ledger, companySlug, canEdit, canReverse } = props;
  const [reversingId, setReversingId] = useState<string | null>(null);
  const reverse = useReversePayment();
  const [editing, setEditing] = useState(false);

  const entries = buildEntries(ledger);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={shop.name}
        description={`${shop.assignedSr?.name ?? "Not assigned"} · pays ${shop.paymentTermsDays} days after delivery · ${[shop.area, shop.phone].filter(Boolean).join(" · ")}`}
        actions={
          <>
            <ShopStatusBadge shop={shop} />
            {canEdit && (
              <Button variant="secondary" onClick={() => setEditing(true)}>
                Change credit limit
              </Button>
            )}
            <Button asChild>
              <Link href={`/workspace/${companySlug}/customers/${shop.id}/payment`}>
                Record a payment
              </Link>
            </Button>
          </>
        }
      />

      <ul className="grid gap-4 sm:grid-cols-3">
        <li>
          <StatCard
            label="Total due"
            value={formatMoney(hasDue(shop) ? getBalanceDue(shop) : "0")}
            hint="Still to pay"
            isProblem={isOverLimit(shop)}
          />
        </li>
        <li>
          <StatCard
            label="Credit limit"
            value={formatMoney(shop.creditLimit)}
            hint="Most it may owe"
          />
        </li>
        <li>
          <StatCard
            label="Balance"
            value={formatMoney(hasAdvance(shop) ? subtractMoney("0", getBalanceDue(shop)) : "0")}
            hint="Paid in advance"
          />
        </li>
      </ul>

      <ShopBillsTable
        bills={ledger.bills}
        totalDue={hasDue(shop) ? getBalanceDue(shop) : "0.00"}
        openingDue={ledger.openingDue}
      />

      <section className="flex flex-col gap-3" aria-labelledby="entries-heading">
        <h2 id="entries-heading" className="text-title-md">
          Payments and returns
        </h2>
        {entries.length === 0 ? (
          <p className="rounded-md border border-hairline p-6 text-body-sm text-muted">
            No payments or returns yet.
          </p>
        ) : (
          <ul className="divide-y divide-hairline rounded-md border border-hairline bg-canvas">
            {entries.map((entry) => (
              <li
                key={entry.id}
                className="flex flex-col gap-1 p-4 text-body-sm sm:flex-row sm:justify-between"
              >
                <span>
                  {formatDate(entry.date)} · {entry.text}
                </span>
                <span className="flex items-center gap-3 text-muted">
                  {entry.label}
                  {canReverse && entry.paymentId && (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => setReversingId(entry.paymentId)}
                    >
                      Reverse
                    </Button>
                  )}
                </span>
              </li>
            ))}
          </ul>
        )}
        <p className="text-body-sm text-muted">
          Payments cannot be edited or deleted. A mistake is fixed with a new entry.
        </p>
      </section>

      <ReasonDialog
        open={reversingId !== null}
        title="Reverse this payment"
        description="The payment stays in the history and a reversing entry is added. The shop's due goes back up."
        confirmLabel="Reverse payment"
        saving={reverse.isPending}
        onConfirm={(reason) => {
          if (!reversingId) return;
          reverse.mutate(
            { paymentId: reversingId, reason },
            {
              onSuccess: () => {
                toast.success("Payment reversed");
                setReversingId(null);
              },
              onError: (error) => toast.error(error.message),
            },
          );
        }}
        onClose={() => setReversingId(null)}
      />

      <CreditTermsDialog shop={editing ? shop : null} onClose={() => setEditing(false)} />
    </div>
  );
}

type TEntry = { id: string; date: string; text: string; label: string; paymentId: string | null };

// Payments and returns of the ledger, newest first. A reversing entry has no reverse button.
function buildEntries(ledger: TShopLedger): TEntry[] {
  const reversed = new Set(ledger.payments.map((payment) => payment.reversesPaymentId));
  const payments = ledger.payments.map((payment) => ({
    id: payment.id,
    date: payment.paidOn,
    text: `${formatMoney(payment.amount)} · ${payment.method.toLowerCase().replaceAll("_", " ")} · to ${payment.receivedBy?.name ?? "a manager"}${payment.reversesPaymentId ? " · reversal" : ""}`,
    label: collectionStatusLabels[payment.collectionStatus],
    paymentId: payment.reversesPaymentId || reversed.has(payment.id) ? null : payment.id,
  }));
  const returns = ledger.returns.map((item) => ({
    id: item.id,
    date: item.createdAt.slice(0, 10),
    text: `${item.returnNumber} · ${item.salesOrder.soNumber}`,
    label: `Credit ${formatMoney(item.creditAmount)}`,
    paymentId: null,
  }));
  return [...payments, ...returns].sort((a, b) => b.date.localeCompare(a.date));
}
