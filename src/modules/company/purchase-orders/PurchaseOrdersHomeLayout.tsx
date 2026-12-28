"use client";

import { Plus } from "lucide-react";
import { Suspense, use, useState } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { useListParams } from "@/components/data-table/useListParams";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { SegmentedControl } from "@/components/SegmentedControl";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { formatWeekday, todayInDhaka } from "@/lib/formatDate";
import { useOrderPage } from "./services/purchase-orders.service.hooks";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { boardQuery, OrderBoard } from "./sections/OrderBoard";
import { OrderDecisionModal, type TDecisionSelection } from "./sections/OrderDecisionModal";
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
  const { role, activeCompany } = useWorkspaceSession();
  const list = useListParams(["view", "tab", "supplier", "sort"]);
  const base = `/workspace/${companySlug}`;
  const view = list.values.view === "list" ? "list" : "board";
  const draftQuery = useOrderPage(
    { ...boardQuery, status: "DRAFT" },
    role !== "staff" && view === "board",
  );
  const [decision, setDecision] = useState<TDecisionSelection | null>(null);
  const drafts = draftQuery.data?.meta?.total ?? 0;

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
        description={`${activeCompany.name}, ${formatWeekday(todayInDhaka())}`}
        actions={
          <>
            <ShowIf condition={view === "board" && drafts > 0}>
              <BaseButton variant="secondary" asChild size="sm">
                <Link href={`${base}/purchase-orders?view=list&tab=draft`}>Drafts {drafts}</Link>
              </BaseButton>
            </ShowIf>
            <SegmentedControl
              label="Show the orders as"
              options={[...views]}
              value={view}
              onChange={(next) => list.set("view", next === "board" ? "" : next)}
              className="self-start sm:self-auto"
            />
            <BaseButton asChild>
              <Link href={`${base}/purchase-orders/new`}>
                <Plus aria-hidden="true" />
                New purchase order
              </Link>
            </BaseButton>
          </>
        }
      />
      {view === "board" ? (
        <OrderBoard base={base} onDecision={setDecision} />
      ) : (
        <OrderList base={base} list={list} onDecision={setDecision} />
      )}
      {decision ? (
        <OrderDecisionModal selection={decision} base={base} onClose={() => setDecision(null)} />
      ) : null}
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
