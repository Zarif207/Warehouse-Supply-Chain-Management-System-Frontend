"use client";

import { Plus } from "lucide-react";
import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { useListParams } from "@/components/data-table/useListParams";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { SegmentedControl } from "@/components/SegmentedControl";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { OrderBoard } from "./sections/OrderBoard";
import { OrderList } from "./sections/OrderList";

type TPurchaseOrdersHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function PurchaseOrdersHomeLayout(props: TPurchaseOrdersHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<PurchaseOrdersSkeleton />}>
        <PurchaseOrdersContent params={params} />
      </Suspense>
    </PageBody>
  );
}

const views = [
  { value: "board", label: "Board" },
  { value: "list", label: "List" },
] as const;

function PurchaseOrdersContent(props: TPurchaseOrdersHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role } = useWorkspaceSession();
  const list = useListParams(["view", "tab", "supplier", "sort"]);
  const base = `/workspace/${companySlug}`;
  const view = list.values.view === "list" ? "list" : "board";

  // Staff open accepted orders from the arrivals when goods come in.
  if (role === "staff") {
    return (
      <Panel>
        <AccessDenied backHref={`${base}/receiving`} />
      </Panel>
    );
  }

  return (
    <>
      <PageHeader
        title="Purchase orders"
        actions={
          <>
            <SegmentedControl
              label="Show the orders as"
              options={[...views]}
              value={view}
              onChange={(next) => list.set("view", next === "board" ? "" : next)}
              className="self-start sm:self-auto"
            />
            <Button asChild>
              <Link href={`${base}/purchase-orders/new`}>
                <Plus aria-hidden="true" />
                New purchase order
              </Link>
            </Button>
          </>
        }
      />
      {view === "board" ? <OrderBoard base={base} /> : <OrderList base={base} list={list} />}
    </>
  );
}

function PurchaseOrdersSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading the orders">
      <Skeleton className="h-24 w-full rounded-md" />
      <Skeleton className="h-96 w-full rounded-md" />
    </div>
  );
}
