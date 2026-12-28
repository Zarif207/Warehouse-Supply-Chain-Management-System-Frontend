import { PackArt } from "@/components/art/PackArt";
import { ProductTile } from "@/components/art/ProductTile";
import { AccessDenied } from "@/components/AccessDenied";
import { DataTable, type TColumn } from "@/components/data-table/DataTable";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { StatusPill } from "@/components/status/StatusPill";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { isApiError } from "@/lib/apiError";
import { formatDate, formatDayMonth, formatMoment } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { packKindOf, toneOf } from "@/lib/packArt";
import { useProduct } from "@/modules/company/products/services/products.service.hooks";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { movementTitle } from "../inventory-calc";
import type { TInventoryProduct, TInventoryRow, TStockLocation } from "../inventory.types";
import { useInventoryProduct, useStockMovements } from "../services/inventory.service.hooks";

export type TWarehouseStock = TInventoryProduct["warehouses"][number];

export function stockFigures(warehouses: TWarehouseStock[]) {
  const onHand = warehouses.reduce((sum, w) => sum + w.onHand, 0);
  const reserved = warehouses.reduce((sum, w) => sum + w.reserved, 0);
  const available = warehouses.reduce((sum, w) => sum + w.available, 0);
  const quarantined = warehouses.reduce((sum, w) => sum + w.quarantined, 0);
  const waiting = warehouses.reduce(
    (sum, w) =>
      sum +
      w.locations.filter((l) => l.shelf.type === "RECEIVING").reduce((n, l) => n + l.onHand, 0),
    0,
  );
  const complete = warehouses.every((w) => w.onHand === 0 || w.locations.length > 0);
  return { onHand, reserved, available, quarantined, waiting: complete ? waiting : undefined };
}
export function shelfName(location: TStockLocation) {
  return location.shelf.type === "RECEIVING"
    ? "Receiving area"
    : location.shelf.type === "QUARANTINE"
      ? "Quarantine"
      : `Shelf ${location.shelf.code}`;
}
export function ShelfArt({
  name,
  count,
  label,
  receiving = false,
}: {
  name: string;
  count: number;
  label: string;
  receiving?: boolean;
}) {
  const packs = Math.min(10, count);
  return (
    <div className="min-w-0 rounded-md bg-canvas p-2 text-ink">
      <div className="flex min-h-8 items-end justify-center gap-1">
        {Array.from({ length: packs }, (_, i) => (
          <PackArt key={i} kind={packKindOf(name)} className={cn("size-6", toneOf(name).art)} />
        ))}
      </div>
      <div
        className={cn(
          "flex justify-between gap-2 rounded-xs px-2 py-1 text-caption-sm",
          receiving ? "bg-pack-amber-soft" : "bg-surface-strong",
        )}
      >
        <span className="font-semibold">{label}</span>
        <span>
          {formatCount(count)} {count === 1 ? "piece" : "pieces"}
        </span>
      </div>
    </div>
  );
}
export function StockBanner({
  name,
  warehouses,
  compact = false,
  showsFigures = false,
}: {
  name: string;
  warehouses: TWarehouseStock[];
  compact?: boolean;
  // Held, waiting and quarantine beside the big number, on the product's own page (12.2).
  showsFigures?: boolean;
}) {
  const f = stockFigures(warehouses);
  const locations = warehouses.flatMap((w) => w.locations);
  const shown = locations.filter((l) => l.onHand > 0).slice(0, 2);
  return (
    <div className="bg-primary text-on-primary">
      <div className="flex flex-wrap items-end justify-between gap-4 px-5 pt-5 pb-3">
        <div>
          <p className="font-semibold">Free to sell</p>
          <p className="text-display-xl">
            {formatCount(f.available)}{" "}
            <span className="text-body-sm">of {formatCount(f.onHand)} pieces</span>
          </p>
        </div>
        {showsFigures ? (
          <dl className="flex flex-wrap gap-x-8 gap-y-3 sm:ml-auto">
            {[
              ["Held for orders", f.reserved],
              ["Waiting for a shelf", f.waiting],
              ["Quarantine", f.quarantined],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-caption-sm">{label}</dt>
                <dd className="text-display-md">
                  {typeof value === "number" ? formatCount(value) : "Not available"}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
        <div className={cn("grid min-w-0 grid-cols-1 gap-2", !compact && "sm:grid-cols-2")}>
          {shown.map((l) => (
            <ShelfArt
              key={l.stockBalanceId}
              name={name}
              count={l.onHand}
              label={shelfName(l)}
              receiving={l.shelf.type === "RECEIVING"}
            />
          ))}
        </div>
      </div>
      <div className="road h-4" />
    </div>
  );
}
export function StockFigures({ warehouses }: { warehouses: TWarehouseStock[] }) {
  const f = stockFigures(warehouses);
  const figures = [
    { label: "Free to sell", value: f.available, tone: "bg-success" },
    { label: "Held for orders", value: f.reserved, tone: "bg-pack-blue" },
    { label: "Waiting for a shelf", value: f.waiting, tone: "bg-pack-amber" },
    { label: "Quarantine", value: f.quarantined, tone: "bg-error" },
  ];
  return (
    <div className="flex flex-col gap-3 p-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {figures.map((item) => (
          <div key={item.label}>
            <p className="flex items-center gap-1 text-caption-sm text-muted">
              <span className={cn("size-2 shrink-0 rounded-full", item.tone)} />
              {item.label}
            </p>
            <p className="text-display-md">
              {item.value === undefined ? "Not available" : formatCount(item.value)}
            </p>
          </div>
        ))}
      </div>
      <div
        className="flex h-2 overflow-hidden rounded-full bg-surface-soft"
        role="img"
        aria-label={`${f.available} available, ${f.reserved} reserved, ${f.quarantined} quarantined`}
      >
        {figures
          .filter((item) => item.label !== "Waiting for a shelf" && (item.value ?? 0) > 0)
          .map((item) => (
            <span key={item.label} className={item.tone} style={{ flexGrow: item.value }} />
          ))}
      </div>
    </div>
  );
}
export function InventoryActions({
  base,
  row,
  supplierId,
}: {
  base: string;
  row: TInventoryRow;
  supplierId?: string;
}) {
  const { role } = useWorkspaceSession();
  const query = new URLSearchParams({
    productId: row.product.id,
    ...(supplierId ? { supplierId } : {}),
  });
  return (
    <div className="flex flex-wrap justify-end gap-2">
      <BaseButton asChild size="sm" variant="secondary">
        <Link
          href={`${base}/inventory/movements?productId=${row.product.id}&warehouse=${row.warehouse.id}`}
        >
          Movements
        </Link>
      </BaseButton>
      <BaseButton asChild size="sm" variant="secondary">
        <Link href={`${base}/inventory/${row.product.id}?warehouse=${row.warehouse.id}`}>
          See it on the shelves
        </Link>
      </BaseButton>
      {/* Only the owner and managers buy. */}
      <ShowIf condition={role !== "staff"}>
        <BaseButton asChild size="sm">
          <Link href={`${base}/purchase-orders/new?${query}`}>Order product</Link>
        </BaseButton>
      </ShowIf>
    </div>
  );
}
export function StockOverview({
  row,
  base,
  compact = false,
}: {
  row: TInventoryRow;
  base: string;
  compact?: boolean;
}) {
  const stock = useInventoryProduct(row.product.id);
  const product = useProduct(row.product.id);
  const movements = useStockMovements({
    query: "",
    warehouseId: row.warehouse.id,
    type: "all",
    productId: row.product.id,
  });
  const warehouses = stock.data?.warehouses.filter((w) => w.warehouse.id === row.warehouse.id);
  if (stock.isPending) return <Skeleton className="h-96 w-full" />;
  if (stock.isError)
    return isApiError(stock.error) && stock.error.kind === "forbidden" ? (
      <AccessDenied backHref={`${base}/inventory`} />
    ) : (
      <ErrorState error={stock.error} onRetry={() => stock.refetch()} />
    );
  if (!warehouses?.length)
    return <p className="p-5 text-muted">No stock detail for this warehouse.</p>;
  const recent =
    movements.data?.pages
      .flatMap((p) => p.data)
      .filter((m) => m.product.id === row.product.id && m.warehouse.id === row.warehouse.id)
      .slice(0, 3) ?? [];
  return (
    <div className="flex h-full flex-col">
      {!compact ? (
        <div className="flex items-center gap-3 p-5">
          <ProductTile name={row.product.name} className="size-12" />
          <div className="min-w-0 flex-1">
            <h2 className="text-display-sm">{row.product.name}</h2>
            <p className="text-body-sm text-muted">
              {[
                row.product.sku,
                product.data?.category?.name,
                product.data ? `${product.data.cartonSize} in a carton` : null,
              ]
                .filter(Boolean)
                .join(", ")}
            </p>
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            {row.available <= 0 ? <StatusPill tone="waiting">None left</StatusPill> : null}
            {row.isLow && row.available > 0 ? <StatusPill tone="waiting">Low</StatusPill> : null}
            {row.isExpiringSoon && row.nextExpiryDate ? (
              <StatusPill tone="waiting">Expires {formatDayMonth(row.nextExpiryDate)}</StatusPill>
            ) : null}
          </div>
        </div>
      ) : null}
      <StockBanner name={row.product.name} warehouses={warehouses} compact={compact} />
      <StockFigures warehouses={warehouses} />
      {warehouses.some((w) => w.locations.length) ? (
        <DataTable
          caption="Where it sits"
          rows={warehouses.flatMap((w) => w.locations)}
          columns={shelfColumns}
          getKey={(location) => location.stockBalanceId}
        />
      ) : (
        <p className="px-5 py-3 text-body-sm text-muted">Shelf details unavailable.</p>
      )}
      {!compact ? (
        <div className="mt-auto p-5">
          <h3 className="mb-2 text-body-sm text-muted">Last changes</h3>
          {movements.isPending ? (
            <Skeleton className="h-12 w-full" />
          ) : movements.isError ? (
            <ErrorState error={movements.error} onRetry={() => movements.refetch()} />
          ) : recent.length ? (
            recent.map((m) => (
              <div
                key={m.id}
                className="flex flex-wrap justify-between gap-2 border-t border-hairline-soft py-2 text-body-sm"
              >
                <span>{movementTitle(m)}</span>
                <span className="text-muted">
                  {formatMoment(m.createdAt)}, {m.createdBy?.name ?? "Unknown"}
                </span>
                <span className="font-semibold">
                  {m.quantityDelta > 0 ? "+" : ""}
                  {m.quantityDelta}
                </span>
              </div>
            ))
          ) : (
            <p className="text-caption-sm text-muted">No changes recorded.</p>
          )}
        </div>
      ) : null}
      <div className="flex flex-wrap justify-between gap-4 border-t border-hairline-soft p-5 text-body-sm">
        <div>
          <p className="text-muted">Order again at</p>
          <p className="font-semibold">
            {product.data?.reorderPoint == null ? "Not set" : `${product.data.reorderPoint} pieces`}
          </p>
        </div>
        <div>
          <p className="text-muted">Main supplier</p>
          <p className="font-semibold">{product.data?.mainSupplier?.name ?? "Not available"}</p>
        </div>
        <div>
          <p className="text-muted">Warehouse</p>
          <p className="font-semibold">{row.warehouse.name}</p>
        </div>
      </div>
      <div className="border-t border-hairline-soft p-4">
        <InventoryActions base={base} row={row} supplierId={product.data?.mainSupplier?.id} />
      </div>
    </div>
  );
}

const shelfColumns: TColumn<TStockLocation>[] = [
  { key: "where", header: "Where it sits", phone: "title", cell: (l) => shelfName(l) },
  { key: "batch", header: "Batch", cell: (l) => l.batch?.batchNumber ?? "No batch" },
  {
    key: "expires",
    header: "Expires",
    cell: (l) => (l.batch?.expiryDate ? formatDate(l.batch.expiryDate) : "Not tracked"),
  },
  { key: "onHand", header: "On hand", align: "right", cell: (l) => formatCount(l.onHand) },
  { key: "held", header: "Held", align: "right", cell: (l) => formatCount(l.reserved) },
  {
    key: "free",
    header: "Free",
    align: "right",
    // Only pieces on a shelf can be sold.
    cell: (l) => (
      <span className="font-semibold">
        {formatCount(l.shelf.type === "SHELF" ? l.onHand - l.reserved : 0)}
      </span>
    ),
  },
];
