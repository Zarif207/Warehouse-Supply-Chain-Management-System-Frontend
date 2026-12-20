"use client";

import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { demoSalesOrders } from "./sales-orders.demo";
import { SalesOrdersSection } from "./sections/SalesOrdersSection";

type TSalesOrdersHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function SalesOrdersHomeLayout(props: TSalesOrdersHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<SalesOrdersSkeleton />}>
      <SalesOrdersContent params={params} />
    </Suspense>
  );
}

function SalesOrdersContent(props: TSalesOrdersHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role, permissions } = useWorkspaceSession();

  // Staff see sales orders only when they have the SR permission to enter them.
  const canEnter = role !== "staff" || permissions.includes("take-sales-orders");
  if (!canEnter) {
    return <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />;
  }

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Sales orders"
        description="Stock is reserved the moment an order is confirmed. A Pending order reserves nothing."
      />
      <Suspense fallback={<SalesOrdersSkeleton />}>
        <SalesOrdersSection initialOrders={demoSalesOrders} companySlug={companySlug} />
      </Suspense>
    </div>
  );
}

function SalesOrdersSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
