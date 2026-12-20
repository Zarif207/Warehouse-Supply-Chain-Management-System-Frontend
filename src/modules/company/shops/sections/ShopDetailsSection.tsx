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
import type { TShop, TShopFormValues, TShopLedger } from "../shops.types";
import { ShopBillsTable } from "./ShopBillsTable";
import { ShopFormDialog } from "./ShopFormDialog";
import { ShopStatusBadge } from "./ShopStatusBadge";

type TShopDetailsSectionProps = {
  shop: TShop;
  ledger: TShopLedger;
  companySlug: string;
  canEdit: boolean;
  warehouses: { id: string; name: string; code: string }[];
};

export function ShopDetailsSection(props: TShopDetailsSectionProps) {
  const { shop, ledger, companySlug, canEdit, warehouses } = props;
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
        totalDue={hasDue(shop) ? Number(getBalanceDue(shop)) : 0}
      />

      <section className="flex flex-col gap-3" aria-labelledby="entries-heading">
        <h2 id="entries-heading" className="text-title-md">
          Payments and returns
        </h2>
        {ledger.entries.length === 0 ? (
          <p className="rounded-md border border-hairline p-6 text-body-sm text-muted">
            No payments or returns yet.
          </p>
        ) : (
          <ul className="divide-y divide-hairline rounded-md border border-hairline bg-canvas">
            {ledger.entries.map((entry) => (
              <li
                key={entry.id}
                className="flex flex-col gap-1 p-4 text-body-sm sm:flex-row sm:justify-between"
              >
                <span>
                  {formatDate(entry.date)} · {entry.text}
                </span>
                <span className="text-muted">{entry.amountLabel}</span>
              </li>
            ))}
          </ul>
        )}
        <p className="text-body-sm text-muted">
          Payments cannot be edited or deleted. A mistake is fixed with a new entry.
        </p>
      </section>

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
