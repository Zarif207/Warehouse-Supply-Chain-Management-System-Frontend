"use client";

import { Phone, Plus, Send } from "lucide-react";
import { Suspense, use, useState } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { NotFoundState } from "@/components/NotFoundState";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { StatusPill } from "@/components/status/StatusPill";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { WarehouseArt } from "@/modules/company/dashboard/art/WarehouseArt";
import { formatMoney } from "@/lib/money";
import { isApiError } from "@/lib/apiError";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { dayOfMoment, ordersDrawn, sentOrders, toPromise } from "./order-promises";
import { InviteSupplierModal } from "./sections/InviteSupplierModal";
import { SupplierFacts } from "./sections/SupplierFacts";
import { SupplierProducts } from "./sections/SupplierProducts";
import { SupplierPromises, SupplierPromisesSkeleton } from "./sections/SupplierPromises";
import {
  useSupplier,
  useSupplierOrderDetails,
  useSupplierOrders,
} from "./services/suppliers.service.hooks";
import { callHref, portalPills } from "./supplier-labels";
import type { TSupplierDetail } from "./suppliers.types";

type TSupplierDetailsHomeLayoutProps = {
  params: Promise<{ companySlug: string; supplierId: string }>;
};

export function SupplierDetailsHomeLayout(props: TSupplierDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<SupplierDetailsSkeleton />}>
        <SupplierContent params={params} />
      </Suspense>
    </PageBody>
  );
}

function SupplierContent(props: TSupplierDetailsHomeLayoutProps) {
  const { params } = props;
  const { companySlug, supplierId } = use(params);
  const { role, activeCompany } = useWorkspaceSession();
  const isAllowed = role !== "staff";
  const supplier = useSupplier(supplierId, isAllowed);
  const orders = useSupplierOrders(supplierId, isAllowed);
  const [isInviting, setInviting] = useState(false);
  const base = `/workspace/${companySlug}`;
  const listHref = `${base}/suppliers`;

  if (!isAllowed) {
    return (
      <Panel>
        <AccessDenied backHref={`${base}/receiving`} />
      </Panel>
    );
  }

  if (supplier.error) {
    const kind = isApiError(supplier.error) ? supplier.error.kind : "server";
    return (
      <Panel>
        {kind === "not-found" || kind === "validation" ? (
          <NotFoundState backHref={listHref} backLabel="All suppliers" />
        ) : kind === "forbidden" ? (
          <AccessDenied backHref={listHref} />
        ) : (
          <ErrorState error={supplier.error} onRetry={() => supplier.refetch()} />
        )}
      </Panel>
    );
  }

  if (!supplier.data) return <SupplierDetailsSkeleton />;

  const { data } = supplier;
  const pill = portalPills[data.portalStatus];

  return (
    <>
      <PageHeader
        title={data.name}
        crumbs={[{ label: "Suppliers", href: listHref }]}
        badge={
          <>
            <StatusPill tone={pill.tone}>{pill.label}</StatusPill>
            <ShowIf condition={!data.isActive}>
              <StatusPill tone="neutral">Not used now</StatusPill>
            </ShowIf>
          </>
        }
        actions={
          <>
            {data.phone ? (
              <Button asChild variant="secondary">
                <a href={callHref(data.phone)}>
                  <Phone aria-hidden="true" />
                  Call {data.contactPerson ?? data.name}
                </a>
              </Button>
            ) : null}
            <ShowIf condition={role === "owner" && data.portalStatus !== "ACTIVE"}>
              <BaseButton variant="secondary" onClick={() => setInviting(true)}>
                <Send aria-hidden="true" />
                {data.portalStatus === "INVITED" ? "Invite again" : "Invite to the portal"}
              </BaseButton>
            </ShowIf>
            <Button asChild>
              <Link href={`${base}/purchase-orders/new?supplierId=${data.id}`}>
                <Plus aria-hidden="true" />
                New order
              </Link>
            </Button>
          </>
        }
      />
      <Panel className="overflow-hidden">
        <div className="bg-primary text-on-primary">
          <div className="flex flex-wrap items-end justify-between gap-4 px-5 pt-5">
            <div className="pb-3">
              <p className="font-semibold">We owe</p>
              <p className="text-display-xl">{formatMoney(data.due)}</p>
              <p className="text-body-sm">
                {data.openPurchaseOrders} open purchase{" "}
                {data.openPurchaseOrders === 1 ? "order" : "orders"}
              </p>
            </div>
            <WarehouseArt
              name={data.name}
              goods={data.products.map((product) => ({ name: product.name, category: null }))}
              className="w-40"
            />
          </div>
          <div className="road h-4" />
        </div>
      </Panel>
      <SupplierHistory supplier={data} orders={orders} />
      <SupplierProducts products={data.products} />
      <InviteSupplierModal
        supplier={data}
        companyName={activeCompany.name}
        isOpen={isInviting}
        onClose={() => setInviting(false)}
      />
    </>
  );
}

type TSupplierHistoryProps = {
  supplier: TSupplierDetail;
  orders: ReturnType<typeof useSupplierOrders>;
};

// The time line and the facts. The orders can fail while the supplier itself is still shown.
function SupplierHistory(props: TSupplierHistoryProps) {
  const { supplier, orders } = props;
  const drawnIds = sentOrders(orders.data ?? [])
    .slice(0, ordersDrawn)
    .map((order) => order.id);
  const details = useSupplierOrderDetails(drawnIds);
  const failed = orders.error ?? details.find((query) => query.error)?.error;
  const drawn = details.flatMap((query) => (query.data ? [query.data] : []));
  const isReady = orders.data !== undefined && drawn.length === drawnIds.length;
  const today = dayOfMoment(new Date());

  return (
    // On a phone the facts come first (8.3).
    <div className="flex flex-col-reverse gap-5 md:flex-col">
      {failed ? (
        <Panel>
          <ErrorState
            error={failed}
            onRetry={() => {
              orders.refetch();
              details.forEach((query) => query.error && query.refetch());
            }}
          />
        </Panel>
      ) : isReady ? (
        <SupplierPromises
          supplierName={supplier.name}
          promises={drawn.map((order) => toPromise(order, today))}
          today={today}
        />
      ) : (
        <SupplierPromisesSkeleton supplierName={supplier.name} />
      )}
      <SupplierFacts
        supplier={supplier}
        orders={orders.data}
        drawn={isReady ? drawn : undefined}
        isLoadingOrders={!failed && !isReady}
      />
    </div>
  );
}

function SupplierDetailsSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading the supplier">
      <Skeleton className="h-32 w-full rounded-md" />
      <Skeleton className="h-80 w-full rounded-md" />
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Skeleton className="h-28 rounded-md" />
        <Skeleton className="h-28 rounded-md" />
        <Skeleton className="h-28 rounded-md" />
        <Skeleton className="h-28 rounded-md" />
      </div>
    </div>
  );
}
