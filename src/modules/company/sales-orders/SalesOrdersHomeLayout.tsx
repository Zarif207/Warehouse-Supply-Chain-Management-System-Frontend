"use client";

import { Plus } from "lucide-react";
import { Suspense, use } from "react";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { PageBody } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { formatWeekday, todayInDhaka } from "@/lib/formatDate";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { OrdersSection } from "./sections/OrdersSection";

type TSalesOrdersHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function SalesOrdersHomeLayout(props: TSalesOrdersHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<SalesOrdersSkeleton />}>
        <SalesOrdersContent params={params} />
      </Suspense>
    </PageBody>
  );
}

function SalesOrdersContent(props: TSalesOrdersHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role, membership, activeCompany } = useWorkspaceSession();
  const base = `/workspace/${companySlug}`;
  // Staff enter orders only with the "Take sales orders" permission (PRD, Roles).
  const canEnter = role !== "staff" || membership.permissions.isSalesRep;

  return (
    <>
      <PageHeader
        title="Sales orders"
        description={`${activeCompany.name}, ${formatWeekday(todayInDhaka())}`}
        actions={
          canEnter ? (
            <BaseButton asChild>
              <Link href={`${base}/sales-orders/new`}>
                <Plus aria-hidden="true" />
                New order
              </Link>
            </BaseButton>
          ) : undefined
        }
      />
      <Suspense fallback={<Skeleton className="h-96 w-full rounded-md" />}>
        <OrdersSection base={base} canEnter={canEnter} />
      </Suspense>
    </>
  );
}

function SalesOrdersSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-hidden="true">
      <Skeleton className="h-28 w-full rounded-md" />
      <Skeleton className="h-20 w-full rounded-md" />
      <Skeleton className="h-96 w-full rounded-md" />
    </div>
  );
}
