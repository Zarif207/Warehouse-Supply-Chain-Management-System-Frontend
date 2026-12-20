"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Link } from "@/components/navigation/Link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { compareMoney, formatMoney } from "@/lib/money";
import { getInitials } from "@/modules/company/workspace-shell/workspace-labels";
import type { TPurchaseOrder } from "@/modules/company/purchase-orders/purchase-orders.types";
import { useInviteSupplier, usePaySupplier } from "../services/suppliers.service.hooks";
import { getDebitTotal, getGoodValue, getPaidTotal } from "../supplier-balance";
import type {
  TSupplierDetail,
  TSupplierPayables,
  TSupplierPaymentValues,
} from "../suppliers.types";
import { useSupplierFormErrors } from "./useSupplierFormErrors";
import { SupplierDeliveries } from "./SupplierDeliveries";
import { SupplierOrdersAndPayments } from "./SupplierOrdersAndPayments";
import { SupplierPaymentDialog } from "./SupplierPaymentDialog";

type TSupplierDetailsSectionProps = {
  supplier: TSupplierDetail;
  payables: TSupplierPayables;
  // DEMO: purchase orders belong to the buying change (`integrate-stock-and-purchasing-api`).
  orders: TPurchaseOrder[];
  companySlug: string;
};

export function SupplierDetailsSection(props: TSupplierDetailsSectionProps) {
  const { supplier, payables, orders, companySlug } = props;
  const [recording, setRecording] = useState(false);
  const { serverErrors, handleError, clearErrors } = useSupplierFormErrors();
  const pay = usePaySupplier(supplier.id);
  const invite = useInviteSupplier(supplier.id);

  const hasDue = compareMoney(payables.due, "0") > 0;

  const handleSavePayment = (values: TSupplierPaymentValues, idempotencyKey: string) => {
    pay.mutate(
      { values, idempotencyKey },
      {
        onSuccess: () => {
          setRecording(false);
          clearErrors();
          toast.success("Payment saved", {
            description: `${formatMoney(values.amount)} to ${supplier.name}`,
          });
        },
        onError: handleError,
      },
    );
  };

  const handleInvite = () => {
    invite.mutate(undefined, {
      onSuccess: () => toast.success("Invitation sent", { description: supplier.email ?? "" }),
      onError: (error) => toast.error(error.message),
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-4">
          <span
            className="flex size-12 shrink-0 items-center justify-center rounded-full bg-surface-strong text-title-sm"
            aria-hidden="true"
          >
            {getInitials(supplier.name)}
          </span>
          <div className="flex flex-col gap-1">
            <h1 className="text-display-lg">{supplier.name}</h1>
            <p className="text-body-sm text-muted">
              {[supplier.address, `delivers in ${supplier.leadTimeDays} days`]
                .filter(Boolean)
                .join(" · ")}{" "}
              · {portalLabels[supplier.portalStatus]}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {supplier.portalStatus === "NONE" && supplier.email && (
            <Button variant="secondary" onClick={handleInvite} disabled={invite.isPending}>
              Invite to portal
            </Button>
          )}
          <Button onClick={() => setRecording(true)} disabled={!hasDue}>
            Record payment
          </Button>
          <Button variant="secondary" asChild>
            <Link href={`/workspace/${companySlug}/purchase-orders`}>New PO</Link>
          </Button>
        </div>
      </div>

      <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Figure label="Good pieces × price" value={formatMoney(getGoodValue(payables))} />
        <Figure label="Debit notes" value={`−${formatMoney(getDebitTotal(payables))}`} />
        <Figure label="Paid" value={`−${formatMoney(getPaidTotal(payables))}`} />
        <Figure label="Due now" value={formatMoney(payables.due)} isProblem={hasDue} />
      </dl>
      {!hasDue && (
        <p>
          <Badge variant="neutral">Paid in full</Badge>
        </p>
      )}

      <SupplierDeliveries receipts={payables.receipts} debitNotes={payables.debitNotes} />
      <SupplierOrdersAndPayments
        orders={orders}
        payments={payables.payments}
        companySlug={companySlug}
      />

      <section
        className="grid gap-4 rounded-md border border-hairline bg-canvas p-6 sm:grid-cols-3"
        aria-label="Contact and terms"
      >
        <Info
          label="Contact"
          lines={[
            supplier.contactPerson ?? "No contact person",
            supplier.phone,
            supplier.email ?? "No email",
          ]}
        />
        <Info
          label="Terms"
          lines={[
            `Delivers in ${supplier.leadTimeDays} days`,
            `Paid within ${supplier.paymentTermsDays} days`,
          ]}
        />
        <Info
          label="Supplies"
          lines={
            supplier.products.length === 0
              ? ["No products listed"]
              : supplier.products.map(
                  (product) => `${product.name} · ${formatMoney(product.buyingPrice)}`,
                )
          }
        />
      </section>

      <SupplierPaymentDialog
        key={String(recording)}
        open={recording}
        supplierName={supplier.name}
        due={payables.due}
        saving={pay.isPending}
        serverErrors={serverErrors}
        onSave={handleSavePayment}
        onClose={() => {
          setRecording(false);
          clearErrors();
        }}
      />
    </div>
  );
}

const portalLabels = {
  NONE: "answers by phone",
  INVITED: "invited to the portal",
  ACTIVE: "portal access on",
} as const;

type TFigureProps = { label: string; value: string; isProblem?: boolean };

function Figure(props: TFigureProps) {
  const { label, value, isProblem = false } = props;

  return (
    <div className="flex flex-col gap-2 rounded-md border border-hairline bg-canvas p-6">
      <dt className="text-caption text-muted">{label}</dt>
      <dd className={isProblem ? "text-display-md text-error-strong" : "text-display-md"}>
        {value}
      </dd>
    </div>
  );
}

type TInfoProps = { label: string; lines: string[] };

function Info(props: TInfoProps) {
  const { label, lines } = props;

  return (
    <div className="flex flex-col gap-1 text-body-sm">
      <span className="text-caption text-muted">{label}</span>
      {lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </div>
  );
}
