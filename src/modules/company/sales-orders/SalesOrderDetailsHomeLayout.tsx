"use client";

import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { SalesOrderDetailsSection } from "./sections/SalesOrderDetailsSection";
import { useSalesOrder } from "./services/sales-orders.service.hooks";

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
  const orderQuery = useSalesOrder(salesOrderId);

  const canView = role !== "staff" || permissions.includes("take-sales-orders");
  if (!canView) {
    return <AccessDenied backHref={`${base}/dashboard`} />;
  }
  if (orderQuery.isError) {
    const error = orderQuery.error;
    if (isApiError(error) && error.kind === "not-found") notFound();
    if (isApiError(error) && error.kind === "forbidden") {
      return <AccessDenied backHref={`${base}/dashboard`} />;
    }
    return <ErrorState message={error.message} onRetry={() => orderQuery.refetch()} />;
  }
  if (!orderQuery.data) return <DetailsSkeleton />;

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
        order={orderQuery.data}
        companySlug={companySlug}
        // Only the owner and a manager confirm, cancel and assign; an SR can only look.
        canManage={role !== "staff"}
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
