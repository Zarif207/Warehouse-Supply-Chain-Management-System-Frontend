import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/cn";
import { isNumberAtLeast, isWholeNumberAtLeast } from "@/lib/validation";
import { demoBoxTypes } from "../picking.demo";
import { findPackLine, getPackUnits, isFullyScanned } from "../picking-scan";
import type { TBoxType, TPackOrder } from "../picking.types";

type TPackingStationProps = {
  orders: TPackOrder[];
  onScan: (orderId: string, lineId: string, count: number) => void;
  onPacked: (orderId: string) => void;
};

export function PackingStation(props: TPackingStationProps) {
  const { orders, onScan, onPacked } = props;
  const [selectedId, setSelectedId] = useState(orders[0]?.id ?? "");
  const order = orders.find((entry) => entry.id === selectedId) ?? orders[0];

  return (
    <aside className="flex flex-col gap-4 rounded-md border border-hairline bg-canvas p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-title-md">Packing station 2</h2>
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
          {/* Remount per order so the scan, box and weight fields start clean. */}
          <PackForm key={order.id} order={order} onScan={onScan} onPacked={onPacked} />
        </>
      )}
    </aside>
  );
}

type TPackFormProps = {
  order: TPackOrder;
  onScan: (orderId: string, lineId: string, count: number) => void;
  onPacked: (orderId: string) => void;
};

function PackForm(props: TPackFormProps) {
  const { order, onScan, onPacked } = props;
  const [scan, setScan] = useState("");
  const [count, setCount] = useState("1");
  const [box, setBox] = useState<TBoxType>("Large carton");
  const [weight, setWeight] = useState("");
  const [scanError, setScanError] = useState("");
  const [weightError, setWeightError] = useState("");

  const handleScan = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const line = findPackLine(order, scan);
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
      setScanError(`Only ${left} of ${line.productName} are left to scan.`);
      return;
    }
    onScan(order.id, line.id, Number(count));
    setScanError("");
    setScan("");
  };

  const handlePacked = () => {
    if (!isNumberAtLeast(weight, 0.1)) {
      setWeightError("Enter the weight in kg.");
      return;
    }
    onPacked(order.id);
    toast.success(`${order.number} packed`, {
      description: `The invoice is created. ${box}, ${weight} kg.`,
    });
  };

  const ready = isFullyScanned(order);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col">
        <span className="text-title-sm">
          {order.number} · {order.shopName}
        </span>
        <span className="text-body-sm text-muted">
          {order.lines.length} lines · {getPackUnits(order)} units ·{" "}
          {order.assignedTo
            ? `delivery assigned to ${order.assignedTo}`
            : "delivery not assigned yet"}
        </span>
      </div>
      <ul className="flex flex-col gap-2">
        {order.lines.map((line) => {
          const done = line.scanned >= line.quantity;
          return (
            <li
              key={line.id}
              className="flex items-center justify-between gap-3 rounded-md border border-hairline px-3 py-2 text-body-sm"
            >
              <span>{line.productName}</span>
              <span className="flex items-center gap-2">
                <span className="tabular-nums">
                  {line.scanned} / {line.quantity}
                </span>
                <Badge variant={done ? "neutral" : "outline"}>
                  {done ? "Scanned" : `${line.quantity - line.scanned} to scan`}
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
        Demo codes: {order.lines.map((line) => line.sku).join(", ")}.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <Label htmlFor="pack-box">Box</Label>
          <Select
            id="pack-box"
            value={box}
            onChange={(event) => setBox(event.target.value as TBoxType)}
          >
            {demoBoxTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Select>
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="pack-weight">Weight (kg)</Label>
          <Input
            id="pack-weight"
            inputMode="decimal"
            value={weight}
            aria-invalid={weightError ? true : undefined}
            onChange={(event) => setWeight(event.target.value)}
          />
          <FieldError>{weightError}</FieldError>
        </div>
      </div>
      <Button disabled={!ready} onClick={handlePacked}>
        Mark packed
      </Button>
      <p className="text-body-sm text-muted">
        Mark packed turns on when every unit has been scanned. A wrong product is not accepted. The
        invoice is created when the order is packed.
      </p>
    </div>
  );
}
