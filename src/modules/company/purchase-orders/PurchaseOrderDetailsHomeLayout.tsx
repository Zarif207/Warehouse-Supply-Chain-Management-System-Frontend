"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, use, useState } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { NotFoundState } from "@/components/NotFoundState";
import { PageBody, Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { DecisionView } from "./sections/DecisionView";
import { OrderDecisionModal, type TDecisionSelection } from "./sections/OrderDecisionModal";
import { CancelOrderModal } from "./sections/CancelOrderModal";
import { SendOrderModal } from "./sections/SendOrderModal";
import { DraftView } from "./sections/DraftView";
import { FollowView } from "./sections/FollowView";
import { NextWaiting } from "./sections/NextWaiting";
import { usePurchaseOrder } from "./services/purchase-orders.service.hooks";

type TPurchaseOrderDetailsHomeLayoutProps = {
  params: Promise<{ companySlug: string; purchaseOrderId: string }>;
};

export function PurchaseOrderDetailsHomeLayout(props: TPurchaseOrderDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<DetailsSkeleton />}>
        <DetailsContent params={params} />
      </Suspense>
    </PageBody>
  );
}

// The status decides what the page is: a draft to send, a decision, or an order to follow.
function DetailsContent(props: TPurchaseOrderDetailsHomeLayoutProps) {
  const { params } = props;
  const { companySlug, purchaseOrderId } = use(params);
  const { role } = useWorkspaceSession();
  const searchParams = useSearchParams();
  const [decision, setDecision] = useState<TDecisionSelection | null>(null);
  const [isCancelling, setCancelling] = useState(false);
  const [isSending, setSending] = useState(searchParams.has("send"));
  const order = usePurchaseOrder(purchaseOrderId, role !== "staff");
  const base = `/workspace/${companySlug}`;
  const listHref = `${base}/purchase-orders`;

  if (role === "staff") {
    return (
      <Panel>
        <AccessDenied backHref={`${base}/receiving`} />
      </Panel>
    );
  }

  if (order.error && !order.data) {
    const kind = isApiError(order.error) ? order.error.kind : "server";
    return (
      <Panel>
        {kind === "not-found" || kind === "validation" ? (
          <NotFoundState backHref={listHref} backLabel="All purchase orders" />
        ) : kind === "forbidden" ? (
          <AccessDenied backHref={listHref} />
        ) : (
          <ErrorState error={order.error} onRetry={() => order.refetch()} />
        )}
      </Panel>
    );
  }

  if (!order.data) return <DetailsSkeleton />;
  const { data } = order;

  return (
    <>
      {decision ? (
        <OrderDecisionModal selection={decision} base={base} onClose={() => setDecision(null)} />
      ) : null}
      {isCancelling ? (
        <CancelOrderModal order={data} isOpen onClose={() => setCancelling(false)} />
      ) : null}
      {isSending ? <SendOrderModal order={data} isOpen onClose={() => setSending(false)} /> : null}
      <ShowIf condition={searchParams.has("decided")}>
        <NextWaiting base={base} decidedId={data.id} />
      </ShowIf>
      {data.status === "DRAFT" ? (
        <DraftView
          key={data.id}
          order={data}
          base={base}
          onSend={() => setSending(true)}
          onCancel={() => setCancelling(true)}
        />
      ) : data.status === "WAITING_FOR_APPROVAL" ? (
        <DecisionView key={data.id} order={data} base={base} onDecision={setDecision} />
      ) : (
        <FollowView
          key={`${data.id}-${searchParams.has("answer")}`}
          order={data}
          base={base}
          startsAnswering={searchParams.has("answer")}
        />
      )}
    </>
  );
}

function DetailsSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading the order">
      <Skeleton className="h-28 w-full rounded-md" />
      <Skeleton className="h-20 w-full rounded-md" />
      <Skeleton className="h-80 w-full rounded-md" />
    </div>
  );
}
