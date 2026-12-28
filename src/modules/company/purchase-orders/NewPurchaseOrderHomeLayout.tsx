"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { NotFoundState } from "@/components/NotFoundState";
import { PageBody, Panel } from "@/components/Panel";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { basketOf, emptyBasket, newLine, type TBasket } from "./basket";
import { OrderForm } from "./sections/OrderForm";
import { usePurchaseOrder } from "./services/purchase-orders.service.hooks";

type TNewPurchaseOrderHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function NewPurchaseOrderHomeLayout(props: TNewPurchaseOrderHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<OrderFormSkeleton />}>
        <NewOrderContent params={params} />
      </Suspense>
    </PageBody>
  );
}

// `?orderId=` changes a draft, `?copyFrom=` copies an order, `?supplierId=` and `?productId=`
// fill in a new one.
function NewOrderContent(props: TNewPurchaseOrderHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role } = useWorkspaceSession();
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId") ?? "";
  const sourceId = orderId || (searchParams.get("copyFrom") ?? "");
  const source = usePurchaseOrder(sourceId, role !== "staff");
  const base = `/workspace/${companySlug}`;
  const listHref = `${base}/purchase-orders`;

  if (role === "staff") {
    return (
      <Panel>
        <AccessDenied backHref={`${base}/receiving`} />
      </Panel>
    );
  }

  if (sourceId) {
    if (source.error) {
      const kind = isApiError(source.error) ? source.error.kind : "server";
      return (
        <Panel>
          {kind === "not-found" || kind === "validation" ? (
            <NotFoundState backHref={listHref} backLabel="All purchase orders" />
          ) : (
            <ErrorState error={source.error} onRetry={() => source.refetch()} />
          )}
        </Panel>
      );
    }
    if (!source.data) return <OrderFormSkeleton />;
    if (orderId && source.data.status !== "DRAFT") {
      return (
        <Panel>
          <EmptyState
            title={`${source.data.poNumber} can no longer be changed`}
            description="Only a draft can be changed."
            action={
              <Button asChild variant="secondary">
                <Link href={`${listHref}/${orderId}`}>Open the order</Link>
              </Button>
            }
          />
        </Panel>
      );
    }
  }

  const productId = searchParams.get("productId");
  const suggested = searchParams.getAll("line").flatMap((raw) => {
    const [id, quantity] = raw.split(":");
    return id &&
      /^[0-9]+$/.test(quantity ?? "") &&
      Number(quantity) > 0 &&
      Number(quantity) <= 1000000000
      ? [{ ...newLine(id), quantity }]
      : [];
  });
  const initial: TBasket = source.data
    ? basketOf(source.data, !orderId)
    : {
        ...emptyBasket,
        supplierId: searchParams.get("supplierId") ?? "",
        warehouseId: searchParams.get("warehouseId") ?? "",
        lines: suggested.length ? suggested : productId ? [newLine(productId)] : [],
      };

  return (
    <OrderForm
      key={searchParams.toString()}
      base={base}
      initial={initial}
      source={source.data}
      orderId={orderId || undefined}
    />
  );
}

function OrderFormSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading the order">
      <Skeleton className="h-28 w-full rounded-md" />
      <Skeleton className="h-20 w-full rounded-md" />
      <Skeleton className="h-96 w-full rounded-md" />
    </div>
  );
}
