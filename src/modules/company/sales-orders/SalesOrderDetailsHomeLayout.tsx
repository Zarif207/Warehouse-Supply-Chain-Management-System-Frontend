"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, use, useState } from "react";
import { ErrorState } from "@/components/ErrorState";
import { NotFoundState } from "@/components/NotFoundState";
import { PageBody, Panel } from "@/components/Panel";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { useCanRecordPayment } from "@/modules/company/invoices/services/invoices.service.hooks";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { canCancel } from "./sales-order-status";
import { CancelOrderModal } from "./sections/CancelOrderModal";
import { ConfirmOrder } from "./sections/ConfirmOrder";
import { OrderJourney } from "./sections/OrderJourney";
import { PendingOrder } from "./sections/PendingOrder";
import { useSalesOrder, useSalesOrderCommand } from "./services/sales-orders.service.hooks";

type TSalesOrderDetailsHomeLayoutProps = {
  params: Promise<{ companySlug: string; salesOrderId: string }>;
};

export function SalesOrderDetailsHomeLayout(props: TSalesOrderDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<DetailsSkeleton />}>
        <DetailsContent params={params} />
      </Suspense>
    </PageBody>
  );
}

// A Pending order shows where it stands, or the confirm step (`?step=confirm`); later statuses
// show the way to the shop.
function DetailsContent(props: TSalesOrderDetailsHomeLayoutProps) {
  const { params } = props;
  const { companySlug, salesOrderId } = use(params);
  const base = `/workspace/${companySlug}`;
  const { role, membership, me } = useWorkspaceSession();
  const isConfirmStep = useSearchParams().get("step") === "confirm";
  const orderQuery = useSalesOrder(salesOrderId);
  const canRecordPayment = useCanRecordPayment(orderQuery.data?.shop.id ?? "");
  // Held here, so the outcome is still known when the reload changes what is shown.
  const confirmation = useSalesOrderCommand(salesOrderId);
  const [isConfirming, setConfirming] = useState(isConfirmStep);
  const [isCancelling, setCancelling] = useState(false);
  const listHref = `${base}/sales-orders`;

  if (orderQuery.error) {
    const error = orderQuery.error;
    const kind = isApiError(error) ? error.kind : "server";
    return (
      <Panel>
        {kind === "not-found" || kind === "forbidden" || kind === "validation" ? (
          <NotFoundState
            backHref={listHref}
            backLabel="All sales orders"
            title="You cannot open this order"
          />
        ) : (
          <ErrorState error={error} onRetry={() => orderQuery.refetch()} />
        )}
      </Panel>
    );
  }
  const order = orderQuery.data;
  if (!order) return <DetailsSkeleton />;

  // Only the owner and managers confirm.
  const canManage = role !== "staff";
  const isMine = order.enteredBy.id === membership.id || order.enteredBy.id === me.user.id;
  const mayCancel =
    canCancel(order.status) && (canManage || (order.status === "PENDING" && isMine));
  const onCancel = mayCancel ? () => setCancelling(true) : undefined;
  const view =
    order.status !== "PENDING" ? (
      <OrderJourney
        order={order}
        base={base}
        canRecordPayment={canRecordPayment}
        onCancel={onCancel}
      />
    ) : (
      <PendingOrder
        order={order}
        base={base}
        canConfirm={canManage}
        isMine={isMine}
        onCancel={onCancel}
        onConfirm={() => setConfirming(true)}
      />
    );
  return (
    <>
      {view}
      {canManage && isConfirming ? (
        <ConfirmOrder
          order={order}
          base={base}
          confirmation={confirmation}
          isOpen
          onClose={() => setConfirming(false)}
        />
      ) : null}
      <CancelOrderModal order={order} isOpen={isCancelling} onClose={() => setCancelling(false)} />
    </>
  );
}

function DetailsSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading the order">
      <Skeleton className="h-28 w-full rounded-md" />
      <Skeleton className="h-96 w-full rounded-md" />
    </div>
  );
}
