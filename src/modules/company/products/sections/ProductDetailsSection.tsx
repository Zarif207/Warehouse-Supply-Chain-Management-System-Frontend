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
import { formatDate } from "@/lib/formatDate";
import { formatBdt, formatCount } from "@/lib/formatNumber";
import {
  daysUntil,
  getPickOrder,
  getRunOut,
  movementLabels,
} from "@/modules/company/inventory/inventory-calc";
import type {
  TMovement,
  TQuarantineRow,
  TStockRow,
} from "@/modules/company/inventory/inventory.types";
import { getStockLevel } from "../product-stock";
import type { TProduct, TProductFormValues } from "../products.types";
import { ProductFormDialog } from "./ProductFormDialog";

type TProductDetailsSectionProps = {
  initialProduct: TProduct;
  companySlug: string;
  otherCodes: string[];
  stockRows: TStockRow[];
  quarantineRows: TQuarantineRow[];
  movements: TMovement[];
  incoming: { quantity: number; reference: string; due: string } | null;
  // Pieces sold on an average day in the last 30 days.
  dailySales: number;
  today: string;
};

const stockLabels = { ok: "In stock", low: "Low stock", out: "Out of stock" } as const;

export function ProductDetailsSection(props: TProductDetailsSectionProps) {
  const {
    initialProduct,
    companySlug,
    otherCodes,
    stockRows,
    quarantineRows,
    movements,
    incoming,
    dailySales,
    today,
  } = props;
  const [product, setProduct] = useState(initialProduct);
  const [isEditing, setIsEditing] = useState(false);
  const base = `/workspace/${companySlug}`;

  const onHand = stockRows.reduce((sum, row) => sum + row.quantity, 0);
  const available = Math.max(onHand - product.reserved, 0);
  const quarantine = quarantineRows.reduce((sum, row) => sum + row.quantity, 0);
  const level = getStockLevel({ ...product, onHand });
  const runOut = getRunOut(available, dailySales);
  const batches = getPickOrder(stockRows, today);
  const recent = [...movements].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 5);

  const handleSave = (values: TProductFormValues) => {
    setProduct((current) => ({ ...current, ...values }));
    toast.success("Product updated", { description: values.name });
    setIsEditing(false);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-display-lg">{product.name}</h1>
            {product.status === "inactive" ? (
              <Badge variant="outline">Inactive</Badge>
            ) : (
              <Badge variant={level === "ok" ? "neutral" : "error"}>{stockLabels[level]}</Badge>
            )}
            {product.tracksBatches && <Badge variant="outline">Tracks expiry</Badge>}
          </div>
          <p className="text-body-sm text-muted">
            {product.code} · carton of {formatCount(product.piecesPerCarton)} · selling price{" "}
            {formatBdt(product.sellingPrice)}, buying price {formatBdt(product.buyingPrice)}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => setIsEditing(true)}>
            Edit
          </Button>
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
            hint={`${batches.length} ${product.tracksBatches ? "batches" : "shelves"} · quarantine ${formatCount(quarantine)}`}
          />
        </li>
        <li>
          <StatCard label="Reserved" value={formatCount(product.reserved)} hint="For open orders" />
        </li>
        <li>
          <StatCard label="Available" value={formatCount(available)} hint="Can still be sold" />
        </li>
        <li>
          <StatCard
            label="Incoming"
            value={formatCount(incoming?.quantity ?? 0)}
            hint={
              incoming
                ? `${incoming.reference} · due ${formatDate(incoming.due)}`
                : "No open orders"
            }
          />
        </li>
        <li>
          <StatCard
            label="Stock value"
            value={formatBdt(onHand * product.buyingPrice)}
            hint={`At ${formatBdt(product.buyingPrice)} a piece`}
          />
        </li>
      </ul>

      <section className="flex flex-col gap-2 rounded-md border border-hairline bg-canvas p-6">
        <h2 className="text-title-md">When it runs out at today&apos;s sales rate</h2>
        <p className="text-body-md">
          {runOut.daysLeft === null
            ? "This product has not sold in the last 30 days."
            : `Selling about ${formatCount(runOut.dailySales)} pieces a day, the ${formatCount(available)} available pieces last about ${formatCount(runOut.daysLeft)} days.`}
        </p>
        {incoming && (
          <p className="text-body-sm text-muted">
            {formatCount(incoming.quantity)} more pieces arrive on {formatDate(incoming.due)} in{" "}
            {incoming.reference}.
          </p>
        )}
        {runOut.daysLeft !== null && runOut.daysLeft <= 14 && (
          <p className="text-body-sm text-error-strong">
            This is under two weeks of stock. Order more, or move pieces from another warehouse.
          </p>
        )}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-title-md">Where it is</h2>
        <div className="rounded-md border border-hairline bg-canvas">
          {batches.length === 0 ? (
            <p className="p-6 text-body-sm text-muted">No pieces on any shelf right now.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Batch</TableHead>
                  <TableHead>Warehouse · shelf</TableHead>
                  <TableHead>Expires</TableHead>
                  <TableHead className="text-right">Pieces</TableHead>
                  <TableHead>Pick order</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {batches.map(({ row, position }) => (
                  <TableRow key={row.id}>
                    <TableCell>{row.batch || "No batch"}</TableCell>
                    <TableCell>
                      {row.warehouseName} · {row.shelf}
                    </TableCell>
                    <TableCell>{row.expiry ? formatDate(row.expiry) : "—"}</TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatCount(row.quantity)}
                    </TableCell>
                    <TableCell>
                      <PickBadge
                        position={position}
                        hasExpiry={row.expiry !== ""}
                        today={today}
                        expiry={row.expiry}
                      />
                    </TableCell>
                  </TableRow>
                ))}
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
          {recent.length === 0 ? (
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
                {recent.map((movement) => (
                  <TableRow key={movement.id}>
                    <TableCell>{formatDate(movement.at.slice(0, 10))}</TableCell>
                    <TableCell>{movementLabels[movement.type]}</TableCell>
                    <TableCell>{movement.reference}</TableCell>
                    <TableCell className="text-right tabular-nums">
                      {movement.type === "reserved" ? "" : movement.change > 0 ? "+" : "−"}
                      {formatCount(Math.abs(movement.change))}
                    </TableCell>
                    <TableCell>{movement.by}</TableCell>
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
        existingCodes={otherCodes}
        onSave={handleSave}
        onClose={() => setIsEditing(false)}
      />
    </div>
  );
}

type TPickBadgeProps = {
  position: number;
  hasExpiry: boolean;
  expiry: string;
  today: string;
};

function PickBadge(props: TPickBadgeProps) {
  const { position, hasExpiry, expiry, today } = props;
  if (hasExpiry && daysUntil(expiry, today) < 0) return <Badge variant="error">Expired</Badge>;
  if (position === 1) return <Badge variant="primary">Ships first</Badge>;
  return <Badge variant="neutral">{`#${position}`}</Badge>;
}
