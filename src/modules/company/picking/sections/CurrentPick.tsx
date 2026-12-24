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
  saving: boolean;
  // Gets the code the worker scanned for the product; the server checks it.
  onPicked: (code: string) => void;
  onMissing: () => void;
};

// The scan state lives here; the parent remounts this component for every new shelf.
export function CurrentPick(props: TCurrentPickProps) {
  const { item, position, total, saving, onPicked, onMissing } = props;
  const [shelfOk, setShelfOk] = useState(false);
  const [productOk, setProductOk] = useState(false);
  const [scan, setScan] = useState("");
  const [productCode, setProductCode] = useState("");
  const [error, setError] = useState("");

  const handleScan = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!shelfOk) {
      // The bin label comes first, so a worker cannot pick from the wrong shelf.
      if (!matchesShelf(item, scan)) {
        setError(`That is not shelf ${item.shelfCode}. Scan the label on the bin.`);
        return;
      }
      setShelfOk(true);
    } else {
      if (!matchesProduct(item, scan)) {
        setError(
          `That product or batch is not accepted. Scan ${item.product.name}, batch ${item.batchNumber}.`,
        );
        return;
      }
      setProductOk(true);
      setProductCode(scan.trim());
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
        <span>{item.lines.map((line) => line.salesOrder.soNumber).join(" and ")}</span>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <span className="rounded-md bg-ink px-4 py-2 text-title-md text-canvas">
          {item.shelfCode}
        </span>
        <div className="flex flex-col">
          <span className="text-title-md">{item.product.name}</span>
          <span className="text-body-md">
            Take <strong>{formatCount(item.remaining)}</strong> · batch {item.batchNumber}
          </span>
          <span className="text-body-sm text-muted">
            {item.lines.map((line) => `${line.quantity} for ${line.shop.name}`).join(" · ")}
          </span>
        </div>
      </div>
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
          The label shows the shelf {item.shelfCode}, the product code {item.product.sku} and batch{" "}
          {item.batchNumber}.
        </p>
      </form>
      <div className="flex flex-wrap gap-3">
        <Button disabled={!productOk || saving} onClick={() => onPicked(productCode)}>
          Confirm {formatCount(item.remaining)} picked
        </Button>
        <Button variant="secondary" disabled={saving} onClick={onMissing}>
          Item missing
        </Button>
      </div>
    </section>
  );
}
