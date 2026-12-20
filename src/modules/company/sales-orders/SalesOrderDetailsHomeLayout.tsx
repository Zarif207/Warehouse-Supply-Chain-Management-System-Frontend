"use client";

import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { Link } from "@/components/navigation/Link";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { demoSalesStaff, getDemoSalesOrder } from "./sales-orders.demo";
import { SalesOrderDetailsSection } from "./sections/SalesOrderDetailsSection";

type TSalesOrderDetailsHomeLayoutProps = {
  params: Promise<{ companySlug: string; salesOrderId: string }>;
};

export function SalesOrderDetailsHomeLayout(props: TSalesOrderDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<DetailsSkeleton />}>
      <DetailsContent params={params} />
    </Suspense>
  );
}

function DetailsContent(props: TSalesOrderDetailsHomeLayoutProps) {
  const { params } = props;
  const { companySlug, salesOrderId } = use(params);
  const base = `/workspace/${companySlug}`;
  const { role, permissions } = useWorkspaceSession();

  const canView = role !== "staff" || permissions.includes("take-sales-orders");
  if (!canView) {
    return <AccessDenied backHref={`${base}/dashboard`} />;
  }

  const order = getDemoSalesOrder(salesOrderId);
  if (!order) notFound();

  return (
    <div className="flex flex-col gap-6">
      <Link
        href={`${base}/sales-orders`}
        className="flex w-fit items-center gap-1 text-body-sm text-muted hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Sales orders
      </Link>
      <SalesOrderDetailsSection
        initialOrder={order}
        companySlug={companySlug}
        // Only the owner and a manager confirm, cancel and assign; an SR can only look.
        canManage={role !== "staff"}
        staffNames={demoSalesStaff}
      />
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-6 w-40" />
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
