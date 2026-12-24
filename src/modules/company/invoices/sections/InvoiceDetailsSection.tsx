"use client";

import { Printer } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/money";
import type { TInvoiceDetail } from "../invoices.types";
import { useInvoiceRevisions } from "../services/invoices.service.hooks";
import { InvoiceDocument } from "./InvoiceDocument";

type TInvoiceDetailsSectionProps = {
  invoice: TInvoiceDetail;
  returnsHref: string;
  orderHref: string;
  invoiceHref: (id: string) => string;
};

export function InvoiceDetailsSection(props: TInvoiceDetailsSectionProps) {
  const { invoice, returnsHref, orderHref, invoiceHref } = props;
  const revisionsQuery = useInvoiceRevisions(invoice.salesOrder.id, invoice.invoiceNumber);
  // Newest version first.
  const revisions = [...(revisionsQuery.data ?? [])].sort((a, b) => b.revisionNo - a.revisionNo);
  const isRevised = revisions.length > 1 || invoice.revisionNo > 1;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={`Invoice ${invoice.invoiceNumber}`}
        description="Created when the order was packed. A return at delivery makes a revised version with the same number, and the first one is kept."
        actions={
          <Button variant="secondary" onClick={() => window.print()}>
            <Printer aria-hidden="true" />
            Print or save as PDF
          </Button>
        }
      />

      {isRevised && revisions.length > 0 && (
        <nav aria-label="Invoice version" className="flex flex-wrap gap-2">
          {revisions.map((item) => (
            <Button
              key={item.id}
              asChild
              variant={item.id === invoice.id ? "primary" : "secondary"}
              size="sm"
            >
              <Link
                href={invoiceHref(item.id)}
                aria-current={item.id === invoice.id ? "page" : undefined}
              >
                Version {item.revisionNo}
                {item.isCurrent ? " (current)" : ""}
              </Link>
            </Button>
          ))}
        </nav>
      )}

      <div
        className={cn("grid gap-6", isRevised && "xl:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]")}
      >
        <InvoiceDocument invoice={invoice} />
        <aside className="flex flex-col gap-4 print:hidden">
          <section className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
            <h2 className="text-title-md">Order {invoice.salesOrder.soNumber}</h2>
            <Link href={orderHref} className="text-body-sm underline">
              Open the sales order
            </Link>
          </section>
          {isRevised && (
            <section className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
              <h2 className="text-title-md">Why there are two versions</h2>
              <p className="text-body-sm text-muted">
                {invoice.revisionReason ?? "The shop sent some pieces back at delivery."} The
                returned pieces went to quarantine, and the shop pays only for what it kept.
              </p>
              {revisions.map((item) => (
                <div key={item.id} className="flex justify-between text-body-sm">
                  <span className="text-muted">Version {item.revisionNo}</span>
                  <strong className="tabular-nums">{formatMoney(item.totalAmount)}</strong>
                </div>
              ))}
              <Link href={returnsHref} className="text-body-sm underline">
                Open the returns
              </Link>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}
