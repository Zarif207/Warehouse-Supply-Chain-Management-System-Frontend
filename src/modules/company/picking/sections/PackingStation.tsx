import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { ErrorState } from "@/components/ErrorState";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { isWholeNumberAtLeast } from "@/lib/validation";
import { getPackUnits, isFullyScanned, matchesPackLine } from "../picking-scan";
import type { TPacking } from "../picking.types";
import { usePackOrder, usePacking } from "../services/picking.service.hooks";

type TPackingStationProps = {
  orders: { id: string; number: string }[];
};

export function PackingStation(props: TPackingStationProps) {
  const { orders } = props;
  const [selectedId, setSelectedId] = useState("");
  const order = orders.find((entry) => entry.id === selectedId) ?? orders[0];
  const packingQuery = usePacking(order?.id ?? "");

  return (
    <aside className="flex flex-col gap-4 rounded-md border border-hairline bg-canvas p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-title-md">Packing station</h2>
        <Badge variant="neutral">Packing</Badge>
      </div>
      {!order ? (
        <p className="text-body-sm text-muted">No orders are waiting to be packed.</p>
      ) : (
        <>
          {orders.length > 1 && (
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Orders to pack">
              {orders.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  role="tab"
                  aria-selected={entry.id === order.id}
                  onClick={() => setSelectedId(entry.id)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-body-sm",
                    entry.id === order.id
                      ? "border-ink bg-ink text-canvas"
                      : "border-hairline hover:border-ink",
                  )}
                >
                  {entry.number}
                </button>
              ))}
            </div>
          )}
          {packingQuery.isError && (
            <ErrorState
              message={packingQuery.error.message}
              onRetry={() => packingQuery.refetch()}
            />
          )}
          {packingQuery.isPending && <Skeleton className="h-64 w-full" aria-busy="true" />}
          {/* Remount per order so the scan fields and counts start clean. */}
          {packingQuery.data && <PackForm key={order.id} packing={packingQuery.data} />}
        </>
      )}
    </aside>
  );
}

type TPackFormProps = {
  packing: TPacking;
};

function PackForm(props: TPackFormProps) {
  const { packing } = props;
  const pack = usePackOrder();
  // Scans made at this station, on top of what the server already counted.
  const [scans, setScans] = useState<Record<string, number>>({});
  const [scan, setScan] = useState("");
  const [count, setCount] = useState("1");
  const [scanError, setScanError] = useState("");

  const lines = packing.lines.map((line) => ({
    ...line,
    scanned: line.scanned + (scans[line.salesOrderItemId] ?? 0),
  }));
  const ready = isFullyScanned(lines);
  const allPicked = lines.every((line) => line.picked >= line.quantity);

  const handleScan = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const line = lines.find((entry) => matchesPackLine(entry, scan));
    if (!line) {
      setScanError("That product is not on this order, so it is not accepted.");
      return;
    }
    if (!isWholeNumberAtLeast(count, 1)) {
      setScanError("Enter how many pieces you scanned, at least 1.");
      return;
    }
    const left = line.quantity - line.scanned;
    if (Number(count) > left) {
      setScanError(`Only ${left} of ${line.product.name} are left to scan.`);
      return;
    }
    setScans((current) => ({
      ...current,
      [line.salesOrderItemId]: (current[line.salesOrderItemId] ?? 0) + Number(count),
    }));
    setScanError("");
    setScan("");
  };

  const handlePacked = () =>
    pack.mutate(
      {
        orderId: packing.salesOrder.id,
        lines: lines.map((line) => ({
          salesOrderItemId: line.salesOrderItemId,
          scanned: line.scanned,
        })),
      },
      {
        onSuccess: () =>
          toast.success(`${packing.salesOrder.soNumber} packed`, {
            description: "The invoice is created.",
          }),
        onError: (error) => toast.error(error.message),
      },
    );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col">
        <span className="text-title-sm">
          {packing.salesOrder.soNumber} · {packing.shop.name}
        </span>
        <span className="text-body-sm text-muted">
          {lines.length} lines · {getPackUnits(lines)} pieces ·{" "}
          {packing.assignedTo
            ? `delivery assigned to ${packing.assignedTo.name}`
            : "delivery not assigned yet"}
        </span>
      </div>
      <ul className="flex flex-col gap-2">
        {lines.map((line) => {
          const done = line.scanned >= line.quantity;
          return (
            <li
              key={line.salesOrderItemId}
              className="flex items-center justify-between gap-3 rounded-md border border-hairline px-3 py-2 text-body-sm"
            >
              <span>{line.product.name}</span>
              <span className="flex items-center gap-2">
                <span className="tabular-nums">
                  {line.scanned} / {line.quantity}
                </span>
                <Badge variant={done ? "neutral" : "outline"}>
                  {line.picked < line.quantity
                    ? "Not picked yet"
                    : done
                      ? "Scanned"
                      : `${line.quantity - line.scanned} to scan`}
                </Badge>
              </span>
            </li>
          );
        })}
      </ul>
      <form
        onSubmit={handleScan}
        noValidate
        className="grid grid-cols-[1fr_5rem_auto] items-end gap-2"
      >
        <div className="flex flex-col gap-1">
          <Label htmlFor="pack-scan">Scan a product</Label>
          <Input
            id="pack-scan"
            value={scan}
            placeholder="Product code"
            aria-invalid={scanError ? true : undefined}
            onChange={(event) => setScan(event.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="pack-count">Pieces</Label>
          <Input
            id="pack-count"
            inputMode="numeric"
            value={count}
            onChange={(event) => setCount(event.target.value)}
          />
        </div>
        <Button type="submit" variant="secondary">
          Scan
        </Button>
      </form>
      <FieldError>{scanError}</FieldError>
      <p className="text-body-sm text-muted">
        Product codes: {lines.map((line) => line.product.barcode ?? line.product.sku).join(", ")}.
      </p>
      <Button disabled={!ready || !allPicked || pack.isPending} onClick={handlePacked}>
        Mark packed
      </Button>
      <p className="text-body-sm text-muted">
        Mark packed turns on when every piece has been picked and scanned. A wrong product is not
        accepted. The invoice is created when the order is packed.
      </p>
    </div>
  );
}
