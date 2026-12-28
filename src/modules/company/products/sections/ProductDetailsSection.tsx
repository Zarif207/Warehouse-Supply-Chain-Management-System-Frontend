"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Link } from "@/components/navigation/Link";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { ProductTile } from "@/components/art/ProductTile";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toFieldErrors } from "@/lib/apiError";
import { formatDate, todayInDhaka } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney, multiplyMoney } from "@/lib/money";
import {
  daysUntil,
  getPickOrder,
  movementLabels,
} from "@/modules/company/inventory/inventory-calc";
import type { TInventoryProduct, TMovement } from "@/modules/company/inventory/inventory.types";
import { getDailyOnHand, getStockLevel } from "../product-stock";
import { useSetProductActive, useUpdateProduct } from "../services/products.service.hooks";
import type { TProductDetail, TProductFormValues } from "../products.types";
import { BatchBlockDialog } from "./BatchBlockDialog";
import { ProductActiveDialog } from "./ProductActiveDialog";
import { ProductFormDialog } from "./ProductFormDialog";

type TProductDetailsSectionProps = {
  product: TProductDetail;
  stock: TInventoryProduct;
  // Newest first; the table shows the first few, the chart uses them all.
  movements: TMovement[];
  companySlug: string;
  // The owner and managers can edit the product and block batches.
  canManage: boolean;
  // Only the owner turns a product off or on.
  canDeactivate: boolean;
};

const stockLabels = { ok: "In stock", low: "Low stock", out: "Out of stock" } as const;

export function ProductDetailsSection(props: TProductDetailsSectionProps) {
  const { product, stock, movements, companySlug, canManage, canDeactivate } = props;
  const [isEditing, setIsEditing] = useState(false);
  const [isTogglingActive, setIsTogglingActive] = useState(false);
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const [blockTarget, setBlockTarget] = useState<{
    batchId: string;
    batchNumber: string;
    blocked: boolean;
  } | null>(null);
  const [today] = useState(todayInDhaka);
  const update = useUpdateProduct(product.id);
  const setActive = useSetProductActive(product.id);
  const base = `/workspace/${companySlug}`;

  const { onHand, reserved, available, quarantined } = product.stock;
  const level = getStockLevel(product);
  const recentMovements = movements.slice(0, 5);
  const locations = stock.warehouses.flatMap((entry) =>
    entry.locations.map((location) => ({ ...location, warehouse: entry.warehouse })),
  );
  const batches = getPickOrder(locations, today).map(({ location, position }) => ({
    row: location,
    position,
  }));

  const handleSave = (values: TProductFormValues) => {
    update.mutate(values, {
      onSuccess: () => {
        toast.success("Product updated", { description: values.name });
        setIsEditing(false);
        setServerErrors({});
      },
      onError: (error) => {
        const fields = toFieldErrors(error);
        if (Object.keys(fields).length > 0) setServerErrors(fields);
        else toast.error(error.message);
      },
    });
  };

  const handleToggleActive = () => {
    const next = !product.isActive;
    setActive.mutate(next, {
      onSuccess: () => {
        toast.success(next ? "Product is active again" : "Product is deactivated", {
          description: product.name,
        });
        setIsTogglingActive(false);
      },
      onError: (error) => toast.error(error.message),
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        crumbs={[{ label: "Products", href: `${base}/products` }]}
        title={product.name}
        badge={
          <>
            {!product.isActive ? (
              <Badge variant="outline">Inactive</Badge>
            ) : (
              <Badge variant={level === "ok" ? "neutral" : "error"}>{stockLabels[level]}</Badge>
            )}
            {product.tracksBatch && <Badge variant="outline">Tracks expiry</Badge>}
          </>
        }
        description={
          <>
            <p>
              {product.sku} · carton of {formatCount(product.cartonSize)} · selling price{" "}
              {formatMoney(product.sellingPrice)}
              {product.buyingPrice ? `, buying price ${formatMoney(product.buyingPrice)}` : ""}
            </p>
            {product.description && <p>{product.description}</p>}
          </>
        }
        actions={
          <div className="flex flex-wrap gap-3">
            {canManage && (
              <Button variant="secondary" onClick={() => setIsEditing(true)}>
                Edit
              </Button>
            )}
            <ShowIf condition={canDeactivate}>
              <Button variant="secondary" onClick={() => setIsTogglingActive(true)}>
                {product.isActive ? "Deactivate" : "Reactivate"}
              </Button>
            </ShowIf>
            <Button variant="secondary" asChild>
              <Link href={`${base}/stock-adjustments`}>Count shelf</Link>
            </Button>
            <Button variant="secondary" asChild>
              <Link href={`${base}/transfers`}>Transfer</Link>
            </Button>
            {canManage && (
              <Button asChild>
                <Link href={`${base}/purchase-orders`}>Create draft PO</Link>
              </Button>
            )}
          </div>
        }
      />

      <Panel className="overflow-hidden">
        <div className="bg-primary text-on-primary">
          <div className="flex items-end justify-between gap-4 px-5 pt-5">
            <div className="pb-3">
              <p className="font-semibold">Available to sell</p>
              <p className="flex flex-wrap items-baseline gap-x-2 text-display-xl">
                {formatCount(available)}{" "}
                <span className="text-title-sm">of {formatCount(onHand)} pieces on hand</span>
              </p>
            </div>
            <ProductTile
              name={product.name}
              category={product.category?.name}
              className="size-28"
            />
          </div>
          <div className="road h-4" />
        </div>
        <dl className="grid gap-4 p-5 sm:grid-cols-3">
          {[
            ["Reserved", formatCount(reserved)],
            ["Quarantine", formatCount(quarantined)],
            [
              "Stock value",
              // Goods in quarantine cannot be sold, so they have no value here or on the dashboard.
              product.buyingPrice
                ? formatMoney(multiplyMoney(product.buyingPrice, onHand - quarantined))
                : "Not shown",
            ],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-body-sm text-muted">{label}</dt>
              <dd className="text-display-lg">{value}</dd>
            </div>
          ))}
        </dl>
      </Panel>
      <Panel className="space-y-4 p-5">
        <h2 className="text-title-md">Stock over time</h2>
        <p className="text-body-sm text-muted">
          Pieces on hand at the end of each day with a recorded movement.
        </p>
        {movements.length ? (
          <StockChart days={getDailyOnHand(movements, onHand)} />
        ) : (
          <p className="text-body-sm text-muted">No recent movements to draw.</p>
        )}
      </Panel>

      <section className="flex flex-col gap-3 rounded-md bg-canvas p-4 shadow-card">
        <h2 className="text-title-md">By warehouse</h2>
        <div className="rounded-md border border-hairline bg-canvas">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Warehouse</TableHead>
                <TableHead className="text-right">On hand</TableHead>
                <TableHead className="text-right max-sm:hidden">Reserved</TableHead>
                <TableHead className="text-right">Available</TableHead>
                <TableHead className="text-right max-sm:hidden">Quarantine</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stock.warehouses.map((entry) => (
                <TableRow key={entry.warehouse.id}>
                  <TableCell>
                    {entry.warehouse.name}
                    <span className="block text-muted sm:hidden">
                      {formatCount(entry.reserved)} reserved, {formatCount(entry.quarantined)}{" "}
                      quarantine
                    </span>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCount(entry.onHand)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums max-sm:hidden">
                    {formatCount(entry.reserved)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCount(entry.available)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums max-sm:hidden">
                    {formatCount(entry.quarantined)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <section className="flex flex-col gap-3 rounded-md bg-canvas p-4 shadow-card">
        <h2 className="text-title-md">Where it is</h2>
        <div className="rounded-md border border-hairline bg-canvas">
          {batches.length === 0 ? (
            <p className="p-6 text-body-sm text-muted">No shelf detail for this product yet.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="max-sm:hidden">Batch</TableHead>
                  <TableHead className="max-sm:px-2">Warehouse · shelf</TableHead>
                  <TableHead className="max-sm:hidden">Expires</TableHead>
                  <TableHead className="text-right max-sm:px-2">Pieces</TableHead>
                  <TableHead className="max-sm:hidden">Pick order</TableHead>
                  {canManage && (
                    <TableHead className="max-sm:px-2">
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  )}
                </TableRow>
              </TableHeader>
              <TableBody>
                {batches.map(({ row, position }) => {
                  const isBlocked = row.batch?.status === "BLOCKED";
                  const batchNumber = row.batch?.batchNumber ?? "No batch";
                  const expiry = row.batch?.expiryDate
                    ? formatDate(row.batch.expiryDate)
                    : "No expiry";
                  const pickBadge = (
                    <PickBadge
                      position={position}
                      blocked={isBlocked}
                      shelfType={row.shelf.type}
                      expiry={row.batch?.expiryDate ?? null}
                      today={today}
                    />
                  );
                  return (
                    <TableRow key={row.stockBalanceId}>
                      <TableCell className="max-sm:hidden">{batchNumber}</TableCell>
                      <TableCell className="max-sm:px-2">
                        {row.warehouse.name} · {row.shelf.code}
                        <span className="block text-muted sm:hidden">
                          {batchNumber} · {expiry}
                        </span>
                      </TableCell>
                      <TableCell className="max-sm:hidden">{expiry}</TableCell>
                      <TableCell className="text-right tabular-nums max-sm:px-2">
                        {formatCount(row.onHand)}
                        <span className="mt-1 block sm:hidden">{pickBadge}</span>
                      </TableCell>
                      <TableCell className="max-sm:hidden">{pickBadge}</TableCell>
                      {canManage && (
                        <TableCell className="text-right max-sm:px-2">
                          {row.batch && (
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() =>
                                setBlockTarget({
                                  batchId: row.batch!.id,
                                  batchNumber: row.batch!.batchNumber,
                                  blocked: !isBlocked,
                                })
                              }
                            >
                              {isBlocked ? "Unblock" : "Block"}
                            </Button>
                          )}
                        </TableCell>
                      )}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </div>
      </section>

      <section className="flex flex-col gap-3 rounded-md bg-canvas p-4 shadow-card">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-title-md">Recent movements</h2>
          <Link
            href={`${base}/inventory/movements?q=${encodeURIComponent(product.name)}`}
            className="flex items-center gap-1 text-body-sm text-muted hover:text-ink"
          >
            Full ledger
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="rounded-md border border-hairline bg-canvas">
          {recentMovements.length === 0 ? (
            <p className="p-6 text-body-sm text-muted">No movements recorded yet.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="max-sm:hidden">When</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="max-sm:hidden">Reference</TableHead>
                  <TableHead className="text-right">Change</TableHead>
                  <TableHead className="max-sm:hidden">By</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentMovements.map((movement) => {
                  const when = formatDate(movement.createdAt.slice(0, 10));
                  const by = movement.createdBy?.name;
                  return (
                    <TableRow key={movement.id}>
                      <TableCell className="max-sm:hidden">{when}</TableCell>
                      <TableCell>
                        {movementLabels[movement.movementType]}
                        <span className="block text-muted sm:hidden">
                          {[when, movement.referenceNumber, by].filter(Boolean).join(" · ")}
                        </span>
                      </TableCell>
                      <TableCell className="max-sm:hidden">
                        {movement.referenceNumber ?? "None"}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {movement.quantityDelta > 0 ? "+" : "−"}
                        {formatCount(Math.abs(movement.quantityDelta))}
                      </TableCell>
                      <TableCell className="max-sm:hidden">{by ?? "Not recorded"}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </div>
      </section>

      <ProductFormDialog
        open={isEditing}
        product={product}
        saving={update.isPending}
        serverErrors={serverErrors}
        onSave={handleSave}
        onClose={() => {
          setIsEditing(false);
          setServerErrors({});
        }}
      />
      <BatchBlockDialog target={blockTarget} onClose={() => setBlockTarget(null)} />
      <ProductActiveDialog
        open={isTogglingActive}
        productName={product.name}
        isDeactivating={product.isActive}
        isSaving={setActive.isPending}
        onConfirm={handleToggleActive}
        onClose={() => setIsTogglingActive(false)}
      />
    </div>
  );
}

type TPickBadgeProps = {
  position: number;
  blocked: boolean;
  shelfType: string;
  expiry: string | null;
  today: string;
};

function PickBadge(props: TPickBadgeProps) {
  const { position, blocked, shelfType, expiry, today } = props;
  if (blocked) return <Badge variant="error">Blocked</Badge>;
  if (expiry && daysUntil(expiry, today) < 0) return <Badge variant="error">Expired</Badge>;
  if (shelfType === "QUARANTINE") return <Badge variant="error">Quarantine</Badge>;
  if (shelfType === "RECEIVING") return <Badge variant="neutral">Not on a shelf</Badge>;
  if (position === 1) return <Badge variant="primary">Ships first</Badge>;
  return <Badge variant="neutral">{`#${position}`}</Badge>;
}

function StockChart({ days }: { days: [string, number][] }) {
  const max = Math.max(1, ...days.map(([, pieces]) => pieces));
  return (
    <div className="flex flex-col gap-3">
      {days.map(([day, pieces]) => (
        <div
          key={day}
          className="grid grid-cols-[6rem_minmax(0,1fr)_4rem] items-center gap-2 text-body-sm sm:gap-4"
        >
          <span>{formatDate(day)}</span>
          <div className="flex h-7 items-center rounded-sm bg-surface-soft">
            <span
              className="h-5 rounded-sm bg-success"
              style={{ width: `${(Math.max(0, pieces) / max) * 100}%` }}
            />
          </div>
          <strong className="text-right tabular-nums">{formatCount(pieces)}</strong>
        </div>
      ))}
    </div>
  );
}
