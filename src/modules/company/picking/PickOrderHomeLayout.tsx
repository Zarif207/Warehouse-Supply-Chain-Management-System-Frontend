"use client";

import { Check, ClipboardList } from "lucide-react";
import { Suspense, use } from "react";
import { PackArt } from "@/components/art/PackArt";
import { ProductTile } from "@/components/art/ProductTile";
import { cn } from "@/lib/cn";
import { packKindOf, toneOf } from "@/lib/packArt";
import { StopList } from "./sections/StopList";
import { EmptyState } from "@/components/EmptyState";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { ProgressBar } from "@/components/ProgressBar";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { buildStops, progressOf, type TPickStop } from "./picking-progress";
import { LoadFailed } from "./sections/LoadFailed";
import { PickWalk } from "./sections/PickWalk";
import { usePickLines, usePickOrder, useStartPicking } from "./services/picking.service.hooks";

type TPickOrderHomeLayoutProps = {
  params: Promise<{ companySlug: string; salesOrderId: string }>;
};

export function PickOrderHomeLayout(props: TPickOrderHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<PickOrderSkeleton />}>
        <PickOrderContent params={params} />
      </Suspense>
    </PageBody>
  );
}

function PickOrderContent(props: TPickOrderHomeLayoutProps) {
  const { params } = props;
  const { companySlug, salesOrderId } = use(params);
  const order = usePickOrder(salesOrderId);
  const lines = usePickLines(salesOrderId);
  const progress = progressOf(lines.data ?? []);
  const stops = buildStops(lines.data ?? []);
  const error = order.error ?? lines.error;
  const isLoading = order.isPending || lines.isPending;
  const counted = `${progress.doneProducts} of ${progress.products}`;

  return (
    <>
      <PageHeader
        title={order.data?.shop.name ?? "Pick an order"}
        crumbs={[{ label: "Orders to pick", href: `/workspace/${companySlug}/picking` }]}
        description={
          isLoading ? (
            <Skeleton className="h-5 w-40" />
          ) : order.data ? (
            `${order.data.soNumber}, ${counted} picked`
          ) : undefined
        }
        actions={
          progress.products > 0 ? (
            <div className="flex items-center gap-3">
              <ProgressBar
                value={progress.doneProducts}
                max={progress.products}
                label="Products picked"
                tone="primary"
                className="h-2 flex-1 sm:w-60"
              />
              <span className="text-body-sm font-semibold whitespace-nowrap">{counted}</span>
            </div>
          ) : undefined
        }
      />
      {error ? (
        <LoadFailed
          error={error}
          companySlug={companySlug}
          onRetry={() => {
            void order.refetch();
            void lines.refetch();
          }}
        />
      ) : (
        <CustomSuspense isLoading={isLoading} fallback={<PickOrderSkeleton />}>
          <PickOrderBody
            companySlug={companySlug}
            salesOrderId={salesOrderId}
            status={order.data?.status ?? ""}
            stops={stops}
          />
        </CustomSuspense>
      )}
    </>
  );
}

type TPickOrderBodyProps = {
  companySlug: string;
  salesOrderId: string;
  status: string;
  stops: TPickStop[];
};

function PickOrderBody(props: TPickOrderBodyProps) {
  const { companySlug, salesOrderId, status, stops } = props;
  const start = useStartPicking();
  const base = `/workspace/${companySlug}/picking`;

  if (status !== "CONFIRMED" && status !== "PICKING") {
    return (
      <Panel>
        <EmptyState
          icon={ClipboardList}
          title="This order is not waiting to be picked."
          description={
            status === "PENDING"
              ? "A manager has to confirm it first."
              : "It was packed, sent out or cancelled already."
          }
          action={
            <Button asChild variant="secondary">
              <Link href={base}>Back to orders to pick</Link>
            </Button>
          }
        />
      </Panel>
    );
  }

  if (stops.length === 0) {
    return (
      <Panel>
        <EmptyState
          icon={ClipboardList}
          title="There is no pick list yet."
          description="Start picking to get the shelves in the order you walk them."
          action={
            <BaseButton isLoading={start.isPending} onClick={() => start.mutate(salesOrderId)}>
              Start picking
            </BaseButton>
          }
        />
      </Panel>
    );
  }

  if (stops.every((stop) => stop.remaining === 0)) {
    const total = stops.reduce((sum, stop) => sum + stop.quantity, 0);
    return (
      <div className="grid gap-4 lg:grid-cols-4">
        <StopList title="The walk" stops={stops} currentKey="" onChoose={() => {}} />
        <Panel className="flex min-h-96 flex-col overflow-hidden lg:col-span-3">
          <div className="bg-primary text-on-primary">
            <div className="flex items-end justify-between p-6">
              <div>
                <p className="font-semibold">Everything is picked</p>
                <p className="text-display-xl">
                  {total} <span className="text-body-md">of {total} pieces</span>
                </p>
              </div>
              <div className="hidden rounded-md bg-pack-brown p-3 sm:flex">
                {stops.slice(0, 3).map((stop) => (
                  <PackArt
                    key={stop.key}
                    kind={packKindOf(stop.product.name)}
                    className="size-12 text-canvas"
                  />
                ))}
              </div>
            </div>
            <div className="road h-4" />
          </div>
          <div className="flex-1 p-5">
            <h2 className="text-title-md">Put the goods into the box and count them once more</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {stops.map((stop) => (
                <div key={stop.key} className="rounded-md bg-surface-soft p-4">
                  <div className="flex items-center gap-3">
                    <ProductTile name={stop.product.name} className="size-12" />
                    <div className="flex-1">
                      <p className="font-semibold">{stop.product.name}</p>
                      <p className="text-caption-sm text-muted">
                        From shelf {stop.shelf.code}
                        {stop.batchNumber ? `, batch ${stop.batchNumber}` : ""}
                      </p>
                    </div>
                    <strong className="text-display-md">{stop.quantity}</strong>
                  </div>
                  <div className="my-3 flex flex-wrap">
                    {Array.from({ length: Math.min(stop.quantity, 32) }, (_, index) => (
                      <PackArt
                        key={index}
                        kind={packKindOf(stop.product.name)}
                        className={cn("size-6", toneOf(stop.product.name).art)}
                      />
                    ))}
                    {stop.quantity > 32 ? (
                      <span className="text-muted">+{stop.quantity - 32}</span>
                    ) : null}
                  </div>
                  <p className="flex items-center gap-2 text-body-sm text-success">
                    <Check className="size-4" />
                    All {stop.quantity} taken
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-end p-5">
            <BaseButton asChild size="lg">
              <Link href={`${base}/${salesOrderId}/pack`}>Pack the order</Link>
            </BaseButton>
          </div>
        </Panel>
      </div>
    );
  }

  return <PickWalk salesOrderId={salesOrderId} orderStatus={status} stops={stops} />;
}

function PickOrderSkeleton() {
  return (
    <div className="grid gap-5 lg:grid-cols-5" aria-hidden="true">
      <Skeleton className="h-96 rounded-md lg:col-span-3" />
      <Skeleton className="h-80 rounded-md lg:col-span-2" />
    </div>
  );
}
