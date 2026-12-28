"use client";

import { Suspense, use, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PortalAnswerModal, type TPortalAnswerChoice } from "./sections/PortalAnswerModal";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { NotFoundState } from "@/components/NotFoundState";
import { PageBody, Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { usePortalCompany } from "../portal-company";
import { useAnswerPortalOrder, usePortalOrder } from "../services/portal.service.hooks";
import { AnswerOrder } from "./sections/AnswerOrder";
import { OrderReceipt } from "./sections/OrderReceipt";

type TPortalOrderDetailsHomeLayoutProps = {
  params: Promise<{ purchaseOrderId: string }>;
};

export function PortalOrderDetailsHomeLayout(props: TPortalOrderDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<DetailsSkeleton />}>
        <DetailsContent params={params} />
      </Suspense>
    </PageBody>
  );
}

// The order's status picks the screen: the question (18.4) or the receipt (18.5).
function DetailsContent(props: TPortalOrderDetailsHomeLayoutProps) {
  const { params } = props;
  const { purchaseOrderId } = use(params);
  const asked = useSearchParams().get("answer");
  const [choice, setChoice] = useState<TPortalAnswerChoice | null>(
    asked === "yes" || asked === "no" ? asked : null,
  );
  const { me, company } = usePortalCompany();
  const orderQuery = usePortalOrder(purchaseOrderId);
  // Held here, so that a refused answer is still known after the order has changed below it.
  const answer = useAnswerPortalOrder(purchaseOrderId);
  const order = orderQuery.data;

  if (orderQuery.isPending) return <DetailsSkeleton />;
  if (!order) {
    const kind = isApiError(orderQuery.error) ? orderQuery.error.kind : null;
    return (
      <Panel className="border-0 shadow-card">
        {kind === "not-found" ? (
          // A supplier sees only the orders sent to them.
          <NotFoundState backHref="/portal/purchase-orders" backLabel="All purchase orders" />
        ) : kind === "forbidden" ? (
          <AccessDenied backHref="/portal/dashboard" />
        ) : (
          <ErrorState error={orderQuery.error} onRetry={() => orderQuery.refetch()} />
        )}
      </Panel>
    );
  }

  const { status, receipts } = order;
  const wasMoved = isApiError(answer.error) && answer.error.kind === "conflict";
  const hasReceipt =
    receipts.length > 0 &&
    (status === "PARTLY_RECEIVED" || status === "RECEIVED" || status === "CLOSED");

  return (
    <>
      <ShowIf condition={wasMoved}>
        <p role="alert" className="rounded-md bg-warning-soft px-5 py-4 text-body-md text-warning">
          {status === "CANCELLED"
            ? `${company.name} cancelled this order. Your answer was not saved.`
            : "This order changed before your answer arrived. Your answer was not saved."}
        </p>
      </ShowIf>
      {choice ? (
        <PortalAnswerModal
          order={order}
          companyName={company.name}
          choice={choice}
          onClose={() => setChoice(null)}
        />
      ) : null}
      {status === "APPROVED" ? (
        <AnswerOrder key={order.id} order={order} companyName={company.name} onAnswer={setChoice} />
      ) : hasReceipt ? (
        <OrderReceipt
          key={order.id}
          order={order}
          companyName={company.name}
          supplierName={me.user.name}
        />
      ) : (
        <AnswerOrder order={order} companyName={company.name} />
      )}
    </>
  );
}

function DetailsSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading the order">
      <Skeleton className="h-40 w-full rounded-md" />
      <Skeleton className="h-96 w-full rounded-md" />
    </div>
  );
}
