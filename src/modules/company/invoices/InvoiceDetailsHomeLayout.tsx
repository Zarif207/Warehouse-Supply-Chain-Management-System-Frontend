"use client";

import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { InvoiceDetailsSection } from "./sections/InvoiceDetailsSection";
import { useInvoice } from "./services/invoices.service.hooks";

type TInvoiceDetailsHomeLayoutProps = {
  params: Promise<{ companySlug: string; invoiceId: string }>;
};

export function InvoiceDetailsHomeLayout(props: TInvoiceDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<InvoiceSkeleton />}>
      <InvoiceContent params={params} />
    </Suspense>
  );
}

function InvoiceContent(props: TInvoiceDetailsHomeLayoutProps) {
  const { params } = props;
  const { companySlug, invoiceId } = use(params);
  const base = `/workspace/${companySlug}`;
  const { role, permissions } = useWorkspaceSession();
  const invoiceQuery = useInvoice(invoiceId);

  const canView = role !== "staff" || permissions.includes("take-sales-orders");
  if (!canView) {
    return <AccessDenied backHref={`${base}/dashboard`} />;
  }
  if (invoiceQuery.isError) {
    const error = invoiceQuery.error;
    if (isApiError(error) && error.kind === "not-found") notFound();
    if (isApiError(error) && error.kind === "forbidden") {
      return <AccessDenied backHref={`${base}/dashboard`} />;
    }
    return <ErrorState message={error.message} onRetry={() => invoiceQuery.refetch()} />;
  }
  if (!invoiceQuery.data) return <InvoiceSkeleton />;
  const invoice = invoiceQuery.data;

  return (
    <div className="flex flex-col gap-6">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-body-sm">
        <Link href={`${base}/invoices`} className="text-muted hover:text-ink">
          Invoices
        </Link>
        <span className="text-muted" aria-hidden="true">
          /
        </span>
        <span aria-current="page">{invoice.invoiceNumber}</span>
      </nav>
      <InvoiceDetailsSection
        invoice={invoice}
        returnsHref={`${base}/returns`}
        orderHref={`${base}/sales-orders/${invoice.salesOrder.id}`}
        invoiceHref={(id) => `${base}/invoices/${id}`}
      />
    </div>
  );
}

function InvoiceSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-6 w-48" />
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-[32rem] w-full" />
    </div>
  );
}
