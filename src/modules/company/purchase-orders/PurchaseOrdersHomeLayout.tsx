"use client";

import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { formatBdt } from "@/lib/formatNumber";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { getOrderTotal, isOnOrder } from "./purchase-order-status";
import { demoPurchaseOrders } from "./purchase-orders.demo";
import { PurchaseOrdersSection } from "./sections/PurchaseOrdersSection";

type TPurchaseOrdersHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function PurchaseOrdersHomeLayout(props: TPurchaseOrdersHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<PurchaseOrdersSkeleton />}>
      <PurchaseOrdersContent params={params} />
    </Suspense>
  );
}

function PurchaseOrdersContent(props: TPurchaseOrdersHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role } = useWorkspaceSession();

  // Staff open accepted orders from their task list when goods arrive; the list is for owner and manager.
  if (role === "staff") {
    return <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />;
  }

  const onOrder = demoPurchaseOrders.filter(isOnOrder);
  const onOrderTotal = onOrder.reduce((sum, order) => sum + getOrderTotal(order), 0);
  const supplierCount = new Set(onOrder.map((order) => order.supplierName)).size;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Purchase orders"
        description={`${formatBdt(onOrderTotal)} on order from ${supplierCount} suppliers`}
      />
      <Suspense fallback={<PurchaseOrdersSkeleton />}>
        <PurchaseOrdersSection initialOrders={demoPurchaseOrders} companySlug={companySlug} />
      </Suspense>
    </div>
  );
}

function PurchaseOrdersSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
