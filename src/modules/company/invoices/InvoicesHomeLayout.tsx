import { Suspense } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { placeholderSession } from "@/modules/company/workspace-shell/workspace-session";
import { demoInvoices } from "./invoices.demo";
import { InvoicesSection } from "./sections/InvoicesSection";

type TInvoicesHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function InvoicesHomeLayout(props: TInvoicesHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<InvoicesSkeleton />}>
      <InvoicesContent params={params} />
    </Suspense>
  );
}

async function InvoicesContent(props: TInvoicesHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = await params;
  const base = `/workspace/${companySlug}`;
  const { role, permissions } = placeholderSession;

  const canView = role !== "staff" || permissions.includes("take-sales-orders");
  if (!canView) {
    return <AccessDenied backHref={`${base}/dashboard`} />;
  }

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Invoices"
        description="An invoice is made when an order is packed. A return at delivery makes a revised version with the same number."
      />
      <InvoicesSection invoices={demoInvoices} companySlug={companySlug} />
    </div>
  );
}

function InvoicesSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <Skeleton className="h-8 w-40" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
