"use client";

import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { Link } from "@/components/navigation/Link";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { demoManagerApprovalLimit, getDemoPurchaseOrder } from "./purchase-orders.demo";
import { PurchaseOrderDetailsSection } from "./sections/PurchaseOrderDetailsSection";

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
  const { role } = useWorkspaceSession();

  if (role === "staff") {
    return <AccessDenied backHref={`${base}/dashboard`} />;
  }

  const order = getDemoPurchaseOrder(purchaseOrderId);
  if (!order) notFound();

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
        initialOrder={order}
        companySlug={companySlug}
        role={role}
        managerLimit={demoManagerApprovalLimit}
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
