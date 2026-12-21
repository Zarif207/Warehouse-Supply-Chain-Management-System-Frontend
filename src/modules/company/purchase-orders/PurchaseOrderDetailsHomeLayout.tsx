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
import { PurchaseOrderDetailsSection } from "./sections/PurchaseOrderDetailsSection";
import { usePurchaseOrder } from "./services/purchase-orders.service.hooks";

type TPurchaseOrderDetailsHomeLayoutProps = {
  params: Promise<{ companySlug: string; purchaseOrderId: string }>;
};

export function PurchaseOrderDetailsHomeLayout(props: TPurchaseOrderDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<DetailsSkeleton />}>
      <DetailsContent params={params} />
    </Suspense>
  );
}

function DetailsContent(props: TPurchaseOrderDetailsHomeLayoutProps) {
  const { params } = props;
  const { companySlug, purchaseOrderId } = use(params);
  const base = `/workspace/${companySlug}`;
  const { role, membership } = useWorkspaceSession();
  const orderQuery = usePurchaseOrder(purchaseOrderId);

  if (role === "staff") {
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
        href={`${base}/purchase-orders`}
        className="flex w-fit items-center gap-1 text-body-sm text-muted hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Purchase orders
      </Link>
      <PurchaseOrderDetailsSection
        order={orderQuery.data}
        companySlug={companySlug}
        role={role}
        // F9: the limit belongs to this member, not to the company.
        canApprovePo={membership?.permissions.canApprovePo ?? false}
        approvalLimit={membership?.permissions.approvalLimitAmount ?? null}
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
