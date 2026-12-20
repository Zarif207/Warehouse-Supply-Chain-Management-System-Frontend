"use client";

import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { Link } from "@/components/navigation/Link";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { demoInvoiceCompany, getDemoInvoice } from "./invoices.demo";
import { InvoiceDetailsSection } from "./sections/InvoiceDetailsSection";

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

  const canView = role !== "staff" || permissions.includes("take-sales-orders");
  if (!canView) {
    return <AccessDenied backHref={`${base}/dashboard`} />;
  }

  const invoice = getDemoInvoice(invoiceId);
  if (!invoice) notFound();

  return (
    <div className="flex flex-col gap-6">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-body-sm">
        <Link href={`${base}/invoices`} className="text-muted hover:text-ink">
          Invoices
        </Link>
        <span className="text-muted" aria-hidden="true">
          /
        </span>
        <span aria-current="page">{invoice.number}</span>
      </nav>
      <InvoiceDetailsSection
        invoice={invoice}
        company={demoInvoiceCompany}
        returnsHref={`${base}/returns`}
        orderHref={`${base}/sales-orders/so-${invoice.orderNumber.slice(3)}`}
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
