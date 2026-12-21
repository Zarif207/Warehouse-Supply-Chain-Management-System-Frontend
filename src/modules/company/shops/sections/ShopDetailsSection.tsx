"use client";

import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { isApiError, toFieldErrors } from "@/lib/apiError";
import { formatMoney, subtractMoney } from "@/lib/money";
import { formatDate } from "@/lib/formatDate";
import { getBalanceDue, hasAdvance, hasDue, isOverLimit } from "../shop-credit";
import { useUpdateCreditTerms, useUpdateShop } from "../services/shops.service.hooks";
import { ReasonDialog } from "@/components/ReasonDialog";
import {
  collectionStatusLabels,
  type TShopLedger,
} from "@/modules/company/payments/payments.types";
import { useReversePayment } from "@/modules/company/payments/services/payments.service.hooks";
import type { TShop, TShopFormValues } from "../shops.types";
import { ShopBillsTable } from "./ShopBillsTable";
import { ShopFormDialog } from "./ShopFormDialog";
import { ShopStatusBadge } from "./ShopStatusBadge";

type TShopDetailsSectionProps = {
  shop: TShop;
  ledger: TShopLedger;
  companySlug: string;
  canEdit: boolean;
  // Only the owner and managers reverse a payment.
  canReverse: boolean;
  warehouses: { id: string; name: string; code: string }[];
};

export function ShopDetailsSection(props: TShopDetailsSectionProps) {
  const { shop, ledger, companySlug, canEdit, canReverse, warehouses } = props;
  const [reversingId, setReversingId] = useState<string | null>(null);
  const reverse = useReversePayment();
  const [editing, setEditing] = useState(false);
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const updateShop = useUpdateShop(shop.id);
  const updateTerms = useUpdateCreditTerms(shop.id);

  // Profile fields and credit terms are two endpoints with two permissions: save them in turn.
  const handleSave = async (values: TShopFormValues) => {
    try {
      await updateShop.mutateAsync(values);
      if (values.creditLimit !== undefined && values.paymentTermsDays !== undefined) {
        await updateTerms.mutateAsync({
          creditLimit: values.creditLimit,
          paymentTermsDays: values.paymentTermsDays,
        });
      }
      toast.success("Shop updated", { description: values.name });
      setEditing(false);
      setServerErrors({});
    } catch (error) {
      if (isApiError(error) && error.code === "DUPLICATE_PHONE") {
        setServerErrors({ phone: error.message });
        return;
      }
      const fields = toFieldErrors(error);
      if (Object.keys(fields).length > 0) setServerErrors(fields);
      else toast.error(error instanceof Error ? error.message : "Could not save the shop.");
    }
  };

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

      <ShopFormDialog
        open={editing}
        shop={shop}
        warehouses={warehouses}
        canSetCredit={canEdit}
        saving={updateShop.isPending || updateTerms.isPending}
        serverErrors={serverErrors}
        onSave={handleSave}
        onClose={() => {
          setEditing(false);
          setServerErrors({});
        }}
      />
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
