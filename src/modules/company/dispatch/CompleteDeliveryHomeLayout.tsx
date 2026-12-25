"use client";

import { CircleCheck, CircleX, Truck } from "lucide-react";
import { Suspense, use, useState } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { Link } from "@/components/navigation/Link";
import { NotFoundState } from "@/components/NotFoundState";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { countOf } from "@/modules/company/picking/picking-progress";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { failureLabel } from "./dispatch-status";
import type { TDelivery, TDeliveryOrder } from "./dispatch.types";
import { AssignModal, type TAssignTarget } from "./sections/AssignModal";
import { DeliveredModal, type TDelivered } from "./sections/DeliveredModal";
import { LoadFailed } from "./sections/LoadFailed";
import { NotDeliveredDrawer } from "./sections/NotDeliveredDrawer";
import { TakePayment } from "./sections/TakePayment";
import {
  useDelivery,
  useDeliveryOrder,
  useSendOutDelivery,
} from "./services/dispatch.service.hooks";

type TCompleteDeliveryHomeLayoutProps = {
  params: Promise<{ companySlug: string; deliveryId: string }>;
};

export function CompleteDeliveryHomeLayout(props: TCompleteDeliveryHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<CompleteSkeleton />}>
        <CompleteContent params={params} />
      </Suspense>
    </PageBody>
  );
}

function CompleteContent(props: TCompleteDeliveryHomeLayoutProps) {
  const { params } = props;
  const { companySlug, deliveryId } = use(params);
  const { role, membership } = useWorkspaceSession();
  const delivery = useDelivery(deliveryId);
  const found = delivery.data ?? null;
  const isAllowed = !!found && (role !== "staff" || found.assignedTo?.id === membership.id);
  const order = useDeliveryOrder(isAllowed ? found.salesOrder.id : null);
  // The drawer and the dialog live here, so that reading the delivery again does not remove them.
  const [isFailing, setFailing] = useState(false);
  const [assigning, setAssigning] = useState<TAssignTarget | null>(null);
  const [result, setResult] = useState<TDelivered | null>(null);
  const error = delivery.error ?? order.error;
  const back = `/workspace/${companySlug}/dispatch`;

  return (
    <>
      <PageHeader
        title={found ? `At ${found.shop.name}` : "Delivery"}
        crumbs={[{ label: "Deliveries", href: back }]}
        description={
          found ? (
            `${found.salesOrder.soNumber}, ${countOf(found.pieces, "piece")}`
          ) : delivery.isPending ? (
            <Skeleton className="h-5 w-40" />
          ) : undefined
        }
      />
      {error ? (
        <LoadFailed
          error={error}
          companySlug={companySlug}
          onRetry={() => {
            void delivery.refetch();
            void order.refetch();
          }}
        />
      ) : (
        <CustomSuspense
          isLoading={delivery.isPending || (isAllowed && order.isPending)}
          fallback={<CompleteSkeleton />}
        >
          {!found ? (
            <Panel>
              <NotFoundState backHref={back} backLabel="Back to deliveries" />
            </Panel>
          ) : !isAllowed ? (
            <Panel>
              <AccessDenied
                backHref={back}
                backLabel="Back to deliveries"
                title="This delivery belongs to somebody else"
                message="Only the person it was given to, or a manager, can finish it."
              />
            </Panel>
          ) : (
            <DeliveryBody
              delivery={found}
              order={order.data}
              companySlug={companySlug}
              onNotDelivered={() => setFailing(true)}
              onDelivered={setResult}
              onTryAgain={() =>
                setAssigning({
                  salesOrderId: found.salesOrder.id,
                  retryDeliveryId: found.id,
                })
              }
            />
          )}
        </CustomSuspense>
      )}
      <NotDeliveredDrawer
        delivery={isAllowed ? found : null}
        open={isFailing}
        onClose={() => setFailing(false)}
      />
      <AssignModal target={assigning} onClose={() => setAssigning(null)} />
      <DeliveredModal result={result} companySlug={companySlug} onClose={() => setResult(null)} />
    </>
  );
}

type TDeliveryBodyProps = {
  delivery: TDelivery;
  order: TDeliveryOrder | undefined;
  companySlug: string;
  onNotDelivered: () => void;
  onTryAgain: () => void;
  onDelivered: (result: TDelivered) => void;
};

function DeliveryBody(props: TDeliveryBodyProps) {
  const { delivery, order, companySlug, onNotDelivered, onTryAgain, onDelivered } = props;
  const { role, membership } = useWorkspaceSession();
  const send = useSendOutDelivery();
  const back = `/workspace/${companySlug}/dispatch`;
  const invoice = order?.invoices.find((item) => item.isCurrent);
  const isMine = delivery.assignedTo?.id === membership.id;

  if (delivery.status === "OUT") {
    return order ? (
      <TakePayment
        delivery={delivery}
        order={order}
        onNotDelivered={onNotDelivered}
        onDelivered={onDelivered}
      />
    ) : null;
  }

  const backButton = (
    <Button asChild variant="secondary" className="w-full sm:w-auto">
      <Link href={back}>Back to deliveries</Link>
    </Button>
  );

  if (delivery.status === "ASSIGNED") {
    return (
      <Panel>
        <EmptyState
          icon={Truck}
          title="This delivery has not left yet."
          description={
            isMine
              ? "Leave with the goods first. The stock goes down then."
              : `${delivery.assignedTo?.name ?? "The person"} takes it out.`
          }
          action={
            <>
              {isMine ? (
                <BaseButton
                  className="w-full sm:w-auto"
                  isLoading={send.isPending}
                  onClick={() => send.mutate(delivery.id)}
                >
                  Leave now
                </BaseButton>
              ) : null}
              {send.error ? (
                <p role="alert" className="text-body-sm text-error-strong">
                  {send.error.message}
                </p>
              ) : null}
              {backButton}
            </>
          }
        />
      </Panel>
    );
  }

  if (delivery.status === "FAILED") {
    const canRetry = role !== "staff" && delivery.orderStatus === "DELIVERY_FAILED";
    return (
      <Panel>
        <EmptyState
          icon={CircleX}
          title={`Not delivered: ${failureLabel(delivery.failureReason).toLowerCase()}`}
          description={delivery.note ?? undefined}
          action={
            <>
              {canRetry ? (
                <BaseButton className="w-full sm:w-auto" onClick={onTryAgain}>
                  Try again with somebody
                </BaseButton>
              ) : null}
              {backButton}
            </>
          }
        />
      </Panel>
    );
  }

  return (
    <Panel>
      <EmptyState
        icon={CircleCheck}
        title="Delivered already."
        action={
          <>
            {invoice ? (
              <Button asChild className="w-full sm:w-auto">
                <Link href={`/workspace/${companySlug}/invoices/${invoice.id}`}>
                  Open the invoice
                </Link>
              </Button>
            ) : null}
            {backButton}
          </>
        }
      />
    </Panel>
  );
}

function CompleteSkeleton() {
  return (
    <div className="grid gap-5 lg:grid-cols-5" aria-hidden="true">
      <Skeleton className="h-120 rounded-md lg:col-span-3" />
      <Skeleton className="h-80 rounded-md lg:col-span-2" />
    </div>
  );
}
