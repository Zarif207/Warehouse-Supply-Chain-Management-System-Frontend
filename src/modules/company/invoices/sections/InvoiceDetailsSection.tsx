"use client";

import { Printer } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { formatBdt } from "@/lib/formatNumber";
import { getTotal } from "../invoice-totals";
import type { TInvoice, TInvoiceCompany } from "../invoices.types";
import { InvoiceDocument } from "./InvoiceDocument";

type TInvoiceDetailsSectionProps = {
  invoice: TInvoice;
  company: TInvoiceCompany;
  returnsHref: string;
  orderHref: string;
};

export function InvoiceDetailsSection(props: TInvoiceDetailsSectionProps) {
  const { invoice, company, returnsHref, orderHref } = props;
  const [shown, setShown] = useState(invoice.versions[0].version);
  const version = invoice.versions.find((item) => item.version === shown) ?? invoice.versions[0];
  const isRevised = invoice.versions.length > 1;
  const first = invoice.versions[invoice.versions.length - 1];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={`Invoice ${invoice.number}`}
        description="Created when the order was packed. A return at delivery makes a revised version with the same number, and the first one is kept."
        actions={
          <Button variant="secondary" onClick={() => window.print()}>
            <Printer aria-hidden="true" />
            Print or save as PDF
          </Button>
        }
      />

      {isRevised && (
        <div role="tablist" aria-label="Invoice version" className="flex flex-wrap gap-2">
          {invoice.versions.map((item) => (
            <Button
              key={item.version}
              role="tab"
              aria-selected={item.version === shown}
              variant={item.version === shown ? "primary" : "secondary"}
              size="sm"
              onClick={() => setShown(item.version)}
            >
              {item.label}
            </Button>
          ))}
        </div>
      )}

      <div
        className={cn("grid gap-6", isRevised && "xl:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]")}
      >
        <InvoiceDocument invoice={invoice} version={version} company={company} />
        <aside className="flex flex-col gap-4 print:hidden">
          <section className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
            <h2 className="text-title-md">Order {invoice.orderNumber}</h2>
            <Link href={orderHref} className="text-body-sm underline">
              Open the sales order
            </Link>
          </section>
          {isRevised && (
            <section className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
              <h2 className="text-title-md">Why there are two versions</h2>
              <p className="text-body-sm text-muted">
                The shop sent some pieces back at delivery. They went to quarantine as{" "}
                {invoice.returnNumber}, and the shop pays only for what it kept.
              </p>
              {invoice.versions.map((item) => (
                <div key={item.version} className="flex justify-between text-body-sm">
                  <span className="text-muted">Version {item.version}</span>
                  <strong className="tabular-nums">{formatBdt(getTotal(item))}</strong>
                </div>
              ))}
              <p className="text-body-sm text-muted">
                Version 1 had {first.items.reduce((sum, item) => sum + item.quantity, 0)} pieces.
              </p>
              <Link href={returnsHref} className="text-body-sm underline">
                Open {invoice.returnNumber}
              </Link>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}
