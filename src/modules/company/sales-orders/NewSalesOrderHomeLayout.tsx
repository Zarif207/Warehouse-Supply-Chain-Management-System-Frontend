"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { PageBody, Panel } from "@/components/Panel";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { OrderPad } from "./sections/OrderPad";

type TNewSalesOrderHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function NewSalesOrderHomeLayout(props: TNewSalesOrderHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<OrderPadSkeleton />}>
        <NewOrderContent params={params} />
      </Suspense>
    </PageBody>
  );
}

// `?customerId=` (or `?shopId=`) and `?productId=` fill in the order.
function NewOrderContent(props: TNewSalesOrderHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role, membership } = useWorkspaceSession();
  const searchParams = useSearchParams();
  const base = `/workspace/${companySlug}`;

  if (role === "staff" && !membership.permissions.isSalesRep) {
    return (
      <Panel>
        <AccessDenied
          backHref={`${base}/dashboard`}
          message="Ask your owner to let you take sales orders."
        />
      </Panel>
    );
  }

  return (
    <OrderPad
      key={searchParams.toString()}
      base={base}
      initialShopId={searchParams.get("customerId") ?? searchParams.get("shopId") ?? ""}
      initialProductId={searchParams.get("productId") ?? ""}
    />
  );
}

function OrderPadSkeleton() {
  return (
    <div className="grid gap-5 lg:grid-cols-3" aria-busy="true" aria-label="Loading the order">
      <Skeleton className="h-96 rounded-md lg:col-span-2" />
      <Skeleton className="h-96 rounded-md" />
    </div>
  );
}
