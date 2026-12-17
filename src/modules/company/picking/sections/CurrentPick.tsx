import { ScanLine } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatCount } from "@/lib/formatNumber";
import { matchesProduct, matchesShelf } from "../picking-scan";
import type { TPickItem } from "../picking.types";

type TCurrentPickProps = {
  item: TPickItem;
  position: number;
  total: number;
  onPicked: () => void;
  onMissing: () => void;
};

// The scan state lives here; the parent remounts this component for every new shelf.
export function CurrentPick(props: TCurrentPickProps) {
  const { item, position, total, onPicked, onMissing } = props;
  const [shelfOk, setShelfOk] = useState(false);
  const [productOk, setProductOk] = useState(false);
  const [scan, setScan] = useState("");
  const [error, setError] = useState("");

  const handleScan = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!shelfOk) {
      // The bin label comes first, so a worker cannot pick from the wrong shelf.
      if (!matchesShelf(item, scan)) {
        setError(`That is not shelf ${item.shelf}. Scan the label on the bin.`);
        return;
      }
      setShelfOk(true);
    } else {
      if (!matchesProduct(item, scan)) {
        setError(
          `That product or batch is not accepted. Scan ${item.productName}, batch ${item.batch}.`,
        );
        return;
      }
      setProductOk(true);
    }
    setError("");
    setScan("");
  };

  const step = productOk ? "Product scanned" : shelfOk ? "Scan the product" : "Scan the bin label";

  return (
    <section className="flex flex-col gap-4 rounded-md border border-ink bg-canvas p-6">
      <div className="flex items-center justify-between gap-3 text-body-sm text-muted">
        <span>
          Shelf {position} of {total}
        </span>
        <span>{item.orders.map((order) => order.orderNumber).join(" and ")}</span>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <span className="rounded-md bg-ink px-4 py-2 text-title-md text-canvas">{item.shelf}</span>
        <div className="flex flex-col">
          <span className="text-title-md">{item.productName}</span>
          <span className="text-body-md">
            Take <strong>{formatCount(item.quantity)}</strong> · batch {item.batch}
          </span>
          <span className="text-body-sm text-muted">
            {item.orders.map((order) => `${order.quantity} for ${order.shopName}`).join(" · ")}
          </span>
        </div>
      </div>
      {item.notice && (
        <p className="rounded-md border border-hairline bg-surface-soft p-3 text-body-sm">
          {item.notice}
        </p>
      )}
      <form onSubmit={handleScan} noValidate className="flex flex-col gap-2">
        <Label htmlFor="pick-scan">{step}</Label>
        <div className="relative">
          <ScanLine
            className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <Input
            id="pick-scan"
            value={scan}
            disabled={productOk}
            placeholder="Scan the bin label, then the product"
            aria-invalid={error ? true : undefined}
            className="pl-10"
            onChange={(event) => setScan(event.target.value)}
          />
        </div>
        <FieldError>{error}</FieldError>
        <p className="text-body-sm text-muted">
          Demo codes: shelf {item.shelf}, product {item.sku} or batch {item.batch}.
        </p>
      </form>
      <div className="flex flex-wrap gap-3">
        <Button disabled={!productOk} onClick={onPicked}>
          Confirm {formatCount(item.quantity)} picked
        </Button>
        <Button variant="secondary" onClick={onMissing}>
          Item missing
        </Button>
      </div>
    </section>
  );
}
