"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, use } from "react";
import { PageBody } from "@/components/Panel";
import { InvoiceList } from "./sections/InvoiceList";
import { OpenedInvoice, OpenedInvoiceSkeleton } from "./sections/OpenedInvoice";
import { PrintSheetStyle } from "./sections/PrintSheetStyle";

type TInvoiceDetailsHomeLayoutProps = {
  params: Promise<{ companySlug: string; invoiceId: string }>;
};

export function InvoiceDetailsHomeLayout(props: TInvoiceDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<OpenedInvoiceSkeleton />}>
        <InvoiceContent params={params} />
      </Suspense>
    </PageBody>
  );
}

// The other invoices on the left, the opened one on the right; a phone shows only the opened one.
function InvoiceContent(props: TInvoiceDetailsHomeLayoutProps) {
  const { params } = props;
  const { companySlug, invoiceId } = use(params);
  const base = `/workspace/${companySlug}`;
  // A delivered sales order links here with `?pay=1` to start on the payment dialog.
  const startPaying = useSearchParams().get("pay") === "1";

  return (
    <div className="flex items-start gap-5">
      <PrintSheetStyle />
      <InvoiceList base={base} openedId={invoiceId} />
      <div className="flex min-w-0 flex-1 flex-col gap-5">
        <OpenedInvoice
          key={invoiceId}
          base={base}
          invoiceId={invoiceId}
          startPaying={startPaying}
        />
      </div>
    </div>
  );
}
