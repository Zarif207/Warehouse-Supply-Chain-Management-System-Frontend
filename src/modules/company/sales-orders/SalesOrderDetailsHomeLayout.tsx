"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, use, useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { NotFoundState } from "@/components/NotFoundState";
import { PageBody, Panel } from "@/components/Panel";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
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
  // Held here, so the outcome is still known when the reload changes what is shown.
  const confirmation = useSalesOrderCommand(salesOrderId);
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
  const isStale =
    isConfirmStep &&
    canManage &&
    order.status !== "PENDING" &&
    !confirmation.isPending &&
    !confirmation.isSuccess;

  const view = isStale ? (
    <Panel>
      <EmptyState
        title={
          order.status === "CANCELLED"
            ? "This order was cancelled"
            : "This order is already confirmed"
        }
        action={
          <Button asChild variant="secondary">
            <Link href={`${listHref}/${order.id}`}>Open {order.soNumber}</Link>
          </Button>
        }
      />
    </Panel>
  ) : order.status !== "PENDING" ? (
    <OrderJourney
      order={order}
      base={base}
      canRecordPayment={canManage || membership.permissions.isSalesRep}
      onCancel={onCancel}
    />
  ) : isConfirmStep && canManage ? (
    <ConfirmOrder order={order} base={base} confirmation={confirmation} onCancel={onCancel} />
  ) : (
    <PendingOrder
      order={order}
      base={base}
      canConfirm={canManage}
      isMine={isMine}
      onCancel={onCancel}
    />
  );

  return (
    <>
      {view}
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
