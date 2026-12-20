"use client";

import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { formatBdt } from "@/lib/formatNumber";
import { formatDate } from "@/lib/formatDate";
import type { TShop, TShopFormValues, TShopLedger } from "../shops.types";
import { ShopBillsTable } from "./ShopBillsTable";
import { ShopFormDialog } from "./ShopFormDialog";
import { ShopStatusBadge } from "./ShopStatusBadge";

type TShopDetailsSectionProps = {
  initialShop: TShop;
  ledger: TShopLedger;
  companySlug: string;
  canEdit: boolean;
  otherPhones: string[];
};

export function ShopDetailsSection(props: TShopDetailsSectionProps) {
  const { initialShop, ledger, companySlug, canEdit, otherPhones } = props;
  const [shop, setShop] = useState(initialShop);
  const [editing, setEditing] = useState(false);

  const handleSave = (values: TShopFormValues) => {
    setShop((current) => ({ ...current, ...values }));
    toast.success("Shop updated", { description: values.name });
    setEditing(false);
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={shop.name}
        description={`${shop.salesRep} · pays ${shop.paymentDays} days after delivery · ${shop.area} · ${shop.phone}`}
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
            value={formatBdt(shop.due)}
            hint="Still to pay"
            isProblem={shop.due > shop.creditLimit}
          />
        </li>
        <li>
          <StatCard
            label="Credit limit"
            value={formatBdt(shop.creditLimit)}
            hint="Most it may owe"
          />
        </li>
        <li>
          <StatCard label="Balance" value={formatBdt(shop.balance)} hint="Paid in advance" />
        </li>
      </ul>

      <ShopBillsTable bills={ledger.bills} totalDue={shop.due} />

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
        otherPhones={otherPhones}
        canSetCredit={canEdit}
        onSave={handleSave}
        onClose={() => setEditing(false)}
      />
    </div>
  );
}
