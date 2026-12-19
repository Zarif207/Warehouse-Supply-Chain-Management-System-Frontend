"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Link } from "@/components/navigation/Link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatBdt } from "@/lib/formatNumber";
import { getInitials } from "@/modules/company/workspace-shell/workspace-session";
import type { TPurchaseOrder } from "@/modules/company/purchase-orders/purchase-orders.types";
import { getDebitTotal, getGoodValue } from "../supplier-balance";
import type {
  TSupplier,
  TSupplierLedger,
  TSupplierPayment,
  TSupplierPaymentValues,
} from "../suppliers.types";
import { SupplierDeliveries } from "./SupplierDeliveries";
import { SupplierOrdersAndPayments } from "./SupplierOrdersAndPayments";
import { SupplierPaymentDialog } from "./SupplierPaymentDialog";

type TSupplierDetailsSectionProps = {
  initialSupplier: TSupplier;
  ledger: TSupplierLedger;
  orders: TPurchaseOrder[];
  companySlug: string;
  recordedBy: string;
};

const today = "2026-12-17";

export function SupplierDetailsSection(props: TSupplierDetailsSectionProps) {
  const { initialSupplier, ledger, orders, companySlug, recordedBy } = props;
  const [supplier, setSupplier] = useState(initialSupplier);
  const [payments, setPayments] = useState<TSupplierPayment[]>(ledger.payments);
  const [recording, setRecording] = useState(false);

  const debitTotal = getDebitTotal(ledger.debitNotes);

  const handleSavePayment = (values: TSupplierPaymentValues) => {
    setPayments((current) => [{ ...values, id: `p-${Date.now()}`, recordedBy }, ...current]);
    setSupplier((current) => ({
      ...current,
      paid: current.paid + values.amount,
      payable: current.payable - values.amount,
    }));
    setRecording(false);
    toast.success("Payment saved", {
      description: `${formatBdt(values.amount)} to ${supplier.name}`,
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
              {supplier.address} · delivers in {ledger.deliveryDays} days ·{" "}
              {supplier.usesPortal ? "portal access on" : "answers by phone"}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={() => setRecording(true)} disabled={supplier.payable === 0}>
            Record payment
          </Button>
          <Button variant="secondary" asChild>
            <Link href={`/workspace/${companySlug}/purchase-orders`}>New PO</Link>
          </Button>
        </div>
      </div>

      <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Figure
          label="Good pieces × price"
          value={formatBdt(getGoodValue(supplier, ledger.debitNotes))}
        />
        <Figure label="Debit notes" value={`−${formatBdt(debitTotal)}`} />
        <Figure label="Paid" value={`−${formatBdt(supplier.paid)}`} />
        <Figure
          label="Due now"
          value={formatBdt(supplier.payable)}
          isProblem={supplier.payable > 0}
        />
      </dl>
      {supplier.payable === 0 && (
        <p>
          <Badge variant="neutral">Paid in full</Badge>
        </p>
      )}

      <SupplierDeliveries deliveries={ledger.deliveries} debitNotes={ledger.debitNotes} />
      <SupplierOrdersAndPayments orders={orders} payments={payments} companySlug={companySlug} />

      <section
        className="grid gap-4 rounded-md border border-hairline bg-canvas p-6 sm:grid-cols-3"
        aria-label="Contact and terms"
      >
        <Info
          label="Contact"
          lines={[supplier.contactPerson, supplier.phone, supplier.email || "No email"]}
        />
        <Info
          label="Delivery days"
          lines={[`${ledger.deliveryDays} days`, "Used by the reorder planner"]}
        />
        <Info label="Supplies" lines={[supplier.supplies || "No products listed"]} />
      </section>

      <SupplierPaymentDialog
        key={String(recording)}
        open={recording}
        supplierName={supplier.name}
        due={supplier.payable}
        today={today}
        onSave={handleSavePayment}
        onClose={() => setRecording(false)}
      />
    </div>
  );
}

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
