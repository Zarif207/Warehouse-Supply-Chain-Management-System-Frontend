"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Link } from "@/components/navigation/Link";
import { StatCard } from "@/components/StatCard";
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
import { formatDate } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney, multiplyMoney } from "@/lib/money";
import {
  daysUntil,
  getPickOrder,
  movementLabels,
} from "@/modules/company/inventory/inventory-calc";
import type { TInventoryProduct, TMovement } from "@/modules/company/inventory/inventory.types";
import { useSetBatchBlocked } from "@/modules/company/inventory/services/inventory.service.hooks";
import { getStockLevel } from "../product-stock";
import { useUpdateProduct } from "../services/products.service.hooks";
import type { TProductDetail, TProductFormValues } from "../products.types";
import { BatchBlockDialog } from "./BatchBlockDialog";
import { ProductFormDialog } from "./ProductFormDialog";

type TProductDetailsSectionProps = {
  product: TProductDetail;
  stock: TInventoryProduct;
  recentMovements: TMovement[];
  companySlug: string;
  // The owner and managers can edit the product and block batches.
  canManage: boolean;
};

const stockLabels = { ok: "In stock", low: "Low stock", out: "Out of stock" } as const;

export function ProductDetailsSection(props: TProductDetailsSectionProps) {
  const { product, stock, recentMovements, companySlug, canManage } = props;
  const [isEditing, setIsEditing] = useState(false);
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const [blockTarget, setBlockTarget] = useState<{
    batchId: string;
    batchNumber: string;
    blocked: boolean;
  } | null>(null);
  const [today] = useState(() => new Date().toISOString().slice(0, 10));
  const update = useUpdateProduct(product.id);
  const setBatchBlocked = useSetBatchBlocked();
  const base = `/workspace/${companySlug}`;

  const { onHand, reserved, available, quarantined } = product.stock;
  const level = getStockLevel(product);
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

  const handleBatchAction = (reason: string) => {
    if (!blockTarget) return;
    const { batchId, batchNumber, blocked } = blockTarget;
    setBatchBlocked.mutate(
      { batchId, blocked, reason },
      {
        onSuccess: () => {
          toast.success(blocked ? "Batch blocked" : "Batch unblocked", {
            description: batchNumber,
          });
          setBlockTarget(null);
        },
        // A 409 means another user changed the batch first; the message says so.
        onError: (error) => toast.error(error.message),
      },
    );
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-display-lg">{product.name}</h1>
            {!product.isActive ? (
              <Badge variant="outline">Inactive</Badge>
            ) : (
              <Badge variant={level === "ok" ? "neutral" : "error"}>{stockLabels[level]}</Badge>
            )}
            {product.tracksBatch && <Badge variant="outline">Tracks expiry</Badge>}
          </div>
          <p className="text-body-sm text-muted">
            {product.sku} · carton of {formatCount(product.cartonSize)} · selling price{" "}
            {formatMoney(product.sellingPrice)}
            {product.buyingPrice ? `, buying price ${formatMoney(product.buyingPrice)}` : ""}
          </p>
          {product.description && <p className="text-body-sm text-muted">{product.description}</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          {canManage && (
            <Button variant="secondary" onClick={() => setIsEditing(true)}>
              Edit
            </Button>
          )}
          <Button variant="secondary" asChild>
            <Link href={`${base}/stock-adjustments`}>Count shelf</Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href={`${base}/transfers`}>Transfer</Link>
          </Button>
          <Button asChild>
            <Link href={`${base}/purchase-orders`}>Create draft PO</Link>
          </Button>
        </div>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <li>
          <StatCard
            label="On hand"
            value={formatCount(onHand)}
            hint={`${stock.warehouses.length} warehouses`}
          />
        </li>
        <li>
          <StatCard label="Reserved" value={formatCount(reserved)} hint="For open orders" />
        </li>
        <li>
          <StatCard label="Available" value={formatCount(available)} hint="Can still be sold" />
        </li>
        <li>
          <StatCard
            label="Quarantine"
            value={formatCount(quarantined)}
            hint="Damaged or returned"
          />
        </li>
        <li>
          <StatCard
            label="Stock value"
            value={
              product.buyingPrice ? formatMoney(multiplyMoney(product.buyingPrice, onHand)) : "—"
            }
            hint={
              product.buyingPrice
                ? `At ${formatMoney(product.buyingPrice)} a piece`
                : "Not shown for your role"
            }
          />
        </li>
      </ul>

      <section className="flex flex-col gap-3">
        <h2 className="text-title-md">By warehouse</h2>
        <div className="rounded-md border border-hairline bg-canvas">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Warehouse</TableHead>
                <TableHead className="text-right">On hand</TableHead>
                <TableHead className="text-right">Reserved</TableHead>
                <TableHead className="text-right">Available</TableHead>
                <TableHead className="text-right">Quarantine</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stock.warehouses.map((entry) => (
                <TableRow key={entry.warehouse.id}>
                  <TableCell>{entry.warehouse.name}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCount(entry.onHand)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCount(entry.reserved)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCount(entry.available)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCount(entry.quarantined)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-title-md">Where it is</h2>
        <div className="rounded-md border border-hairline bg-canvas">
          {batches.length === 0 ? (
            <p className="p-6 text-body-sm text-muted">No shelf detail for this product yet.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Batch</TableHead>
                  <TableHead>Warehouse · shelf</TableHead>
                  <TableHead>Expires</TableHead>
                  <TableHead className="text-right">Pieces</TableHead>
                  <TableHead>Pick order</TableHead>
                  {canManage && (
                    <TableHead>
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  )}
                </TableRow>
              </TableHeader>
              <TableBody>
                {batches.map(({ row, position }) => {
                  const isBlocked = row.batch?.status === "BLOCKED";
                  return (
                    <TableRow key={row.stockBalanceId}>
                      <TableCell>{row.batch?.batchNumber ?? "No batch"}</TableCell>
                      <TableCell>
                        {row.warehouse.name} · {row.shelf.code}
                      </TableCell>
                      <TableCell>
                        {row.batch?.expiryDate ? formatDate(row.batch.expiryDate) : "—"}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {formatCount(row.onHand)}
                      </TableCell>
                      <TableCell>
                        <PickBadge
                          position={position}
                          blocked={isBlocked}
                          expiry={row.batch?.expiryDate ?? null}
                          today={today}
                        />
                      </TableCell>
                      {canManage && (
                        <TableCell className="text-right">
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

      <section className="flex flex-col gap-3">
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
                  <TableHead>When</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Reference</TableHead>
                  <TableHead className="text-right">Change</TableHead>
                  <TableHead>By</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentMovements.map((movement) => (
                  <TableRow key={movement.id}>
                    <TableCell>{formatDate(movement.createdAt.slice(0, 10))}</TableCell>
                    <TableCell>{movementLabels[movement.movementType]}</TableCell>
                    <TableCell>{movement.referenceNumber ?? "—"}</TableCell>
                    <TableCell className="text-right tabular-nums">
                      {movement.quantityDelta > 0 ? "+" : "−"}
                      {formatCount(Math.abs(movement.quantityDelta))}
                    </TableCell>
                    <TableCell>{movement.createdBy?.name ?? "—"}</TableCell>
                  </TableRow>
                ))}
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
      <BatchBlockDialog
        target={blockTarget}
        saving={setBatchBlocked.isPending}
        onConfirm={handleBatchAction}
        onClose={() => setBlockTarget(null)}
      />
    </div>
  );
}

type TPickBadgeProps = {
  position: number;
  blocked: boolean;
  expiry: string | null;
  today: string;
};

function PickBadge(props: TPickBadgeProps) {
  const { position, blocked, expiry, today } = props;
  if (blocked) return <Badge variant="error">Blocked</Badge>;
  if (expiry && daysUntil(expiry, today) < 0) return <Badge variant="error">Expired</Badge>;
  if (position === 1) return <Badge variant="primary">Ships first</Badge>;
  return <Badge variant="neutral">{`#${position}`}</Badge>;
}
