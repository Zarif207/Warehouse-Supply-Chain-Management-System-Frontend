"use client";
import { Suspense, use } from "react";
import { useSearchParams } from "next/navigation";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { EmptyState } from "@/components/EmptyState";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Skeleton } from "@/components/ui/skeleton";
import { Select } from "@/components/ui/select";
import { StatusPill } from "@/components/status/StatusPill";
import { isApiError } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { formatDate, formatMoment, todayInDhaka } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { setUrlParam } from "@/lib/urlFilters";
import { daysUntil, movementDot, movementTitle, shelfPlace } from "./inventory-calc";
import type { TStockLocation } from "./inventory.types";
import { useInventoryProduct, useStockMovements } from "./services/inventory.service.hooks";
import { ShelfArt, shelfName, StockBanner } from "./sections/StockOverview";

type TProps = { params: Promise<{ companySlug: string; productId: string }> };
export function ProductStockHomeLayout(props: TProps) {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full" />}>
      <ProductStockContent {...props} />
    </Suspense>
  );
}
function ProductStockContent({ params }: TProps) {
  const { companySlug, productId } = use(params);
  const search = useSearchParams();
  const warehouseId = search.get("warehouse") ?? "all";
  const query = useInventoryProduct(productId);
  const movements = useStockMovements({ query: "", warehouseId, type: "all", productId });
  const base = `/workspace/${companySlug}`;
  const movementHref = `${base}/inventory/movements?productId=${productId}&warehouse=${warehouseId}`;
  if (query.isPending) return <Skeleton className="h-96 w-full" />;
  if (query.isError)
    return (
      <Panel>
        {isApiError(query.error) && query.error.kind === "forbidden" ? (
          <AccessDenied backHref={`${base}/inventory`} />
        ) : (
          <ErrorState error={query.error} onRetry={() => query.refetch()} />
        )}
      </Panel>
    );
  const { product, warehouses: all } = query.data;
  const warehouses = all.filter((w) => warehouseId === "all" || warehouseId === w.warehouse.id);
  const locations = warehouses.flatMap((w) =>
    w.locations.map((l) => ({ ...l, warehouse: w.warehouse.name })),
  );
  const grouped = new Map<string, typeof locations>();
  for (const l of locations) {
    const key = l.batch?.id ?? "untracked";
    grouped.set(key, [...(grouped.get(key) ?? []), l]);
  }
  const batches = [...grouped.values()].sort((a, b) =>
    (a[0].batch?.expiryDate ?? "9999").localeCompare(b[0].batch?.expiryDate ?? "9999"),
  );
  const today = todayInDhaka();
  const recent =
    movements.data?.pages
      .flatMap((p) => p.data)
      .filter(
        (m) =>
          m.product.id === productId && (warehouseId === "all" || m.warehouse.id === warehouseId),
      )
      .slice(0, 12) ?? [];
  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title={product.name}
        description={`Inventory, ${product.sku}`}
        crumbs={[{ label: "Inventory", href: `${base}/inventory` }]}
        actions={
          <>
            <Select
              aria-label="Warehouse"
              value={warehouseId}
              onChange={(e) => setUrlParam("warehouse", e.target.value, "all")}
            >
              <option value="all">All warehouses</option>
              {all.map((w) => (
                <option key={w.warehouse.id} value={w.warehouse.id}>
                  {w.warehouse.name}
                </option>
              ))}
            </Select>
            <BaseButton asChild variant="secondary">
              <Link href={`${base}/inventory`}>Inventory</Link>
            </BaseButton>
            <BaseButton asChild variant="secondary">
              <Link href={movementHref}>Movements</Link>
            </BaseButton>
          </>
        }
      />
      <Panel className="overflow-hidden">
        <StockBanner name={product.name} warehouses={warehouses} showsFigures />
      </Panel>
      <div className="grid items-stretch gap-4 lg:grid-cols-3">
        <Panel className="flex flex-col gap-3 p-5 lg:col-span-2">
          <h2 className="text-title-md">By batch, soonest expiry first</h2>
          {batches.length ? (
            batches.map((batch) => {
              const first = batch[0];
              const expiry = first.batch?.expiryDate;
              const days = expiry ? daysUntil(expiry.slice(0, 10), today) : null;
              return (
                <div
                  key={first.batch?.id ?? "untracked"}
                  className="grid items-center gap-5 rounded-md p-5 shadow-card sm:grid-cols-5"
                >
                  <div>
                    <p className="text-caption-sm text-muted">Expires</p>
                    <p className="text-title-md">{expiry ? formatDate(expiry) : "Not tracked"}</p>
                    {days !== null ? (
                      <p className="text-caption-sm text-muted">
                        {days < 0 ? `${Math.abs(days)} days expired` : `${days} days left`}
                      </p>
                    ) : null}
                  </div>
                  <div className="flex min-w-0 flex-col gap-5 sm:col-span-4">
                    <div className="flex flex-wrap justify-between gap-2">
                      <h3 className="font-semibold">
                        {first.batch ? `Batch ${first.batch.batchNumber}` : "No batch"}
                      </h3>
                      {first.batch?.status === "BLOCKED" ||
                      first.batch?.status === "EXPIRED" ||
                      (days !== null && days < 0) ? (
                        <StatusPill tone="waiting">Cannot be sold</StatusPill>
                      ) : null}
                    </div>
                    {batch.map((location) => (
                      <BatchLocation
                        key={location.stockBalanceId}
                        name={product.name}
                        location={location}
                        base={base}
                      />
                    ))}
                  </div>
                </div>
              );
            })
          ) : (
            <EmptyState title="No shelf details available" />
          )}
        </Panel>
        <Panel className="flex flex-col gap-4 p-5">
          <h2 className="text-title-md">What happened to it</h2>
          {movements.isPending ? (
            <Skeleton className="h-64 w-full" />
          ) : movements.isError ? (
            <ErrorState error={movements.error} onRetry={() => movements.refetch()} />
          ) : recent.length ? (
            <ul className="divide-y divide-hairline-soft">
              {recent.map((m) => (
                <li key={m.id} className="flex gap-3 py-3 text-body-sm">
                  <span className={cn("mt-1 size-2 shrink-0 rounded-full", movementDot(m))} />
                  <div className="flex-1">
                    <p className="font-semibold">{movementTitle(m)}</p>
                    <p className="text-caption-sm text-muted">
                      {m.quantityDelta > 0 ? "into" : "from"} {shelfPlace(m.shelf)}
                      {m.batch ? `, batch ${m.batch.batchNumber}` : ""}
                    </p>
                    <p className="text-caption-sm text-muted">
                      {formatMoment(m.createdAt)}
                      {m.createdBy ? `, ${m.createdBy.name}` : ""}
                    </p>
                  </div>
                  <span className="font-semibold">
                    {m.quantityDelta > 0 ? "+" : ""}
                    {m.quantityDelta}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="No movements recorded" />
          )}
          <div className="mt-auto flex justify-end border-t border-hairline-soft pt-4">
            <BaseButton asChild variant="secondary">
              <Link href={movementHref}>All its movements</Link>
            </BaseButton>
          </div>
        </Panel>
      </div>
    </div>
  );
}
function BatchLocation({
  name,
  location,
  base,
}: {
  name: string;
  location: TStockLocation & { warehouse: string };
  base: string;
}) {
  const receiving = location.shelf.type === "RECEIVING";
  const quarantine = location.shelf.type === "QUARANTINE";
  return (
    <div className="flex flex-col gap-2">
      <ShelfArt
        name={name}
        count={location.onHand}
        label={`${location.warehouse}, ${shelfName(location)}`}
        receiving={receiving}
      />
      <div className="flex flex-wrap items-center justify-between gap-3 text-caption-sm">
        <p className="text-muted">
          {formatCount(location.onHand)} on hand
          {receiving
            ? " in receiving"
            : quarantine
              ? " in quarantine"
              : `, ${formatCount(location.reserved)} held`}
        </p>
        {receiving ? (
          <BaseButton asChild size="sm">
            <Link href={`${base}/receiving/putaway`}>Put on a shelf</Link>
          </BaseButton>
        ) : quarantine ? (
          <StatusPill tone="waiting">Quarantine</StatusPill>
        ) : null}
      </div>
    </div>
  );
}
