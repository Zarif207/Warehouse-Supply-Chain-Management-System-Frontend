"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Link } from "@/components/navigation/Link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { isApiError } from "@/lib/apiError";
import { formatDate } from "@/lib/formatDate";
import { useArrivals } from "@/modules/company/receiving/services/receiving.service.hooks";
import { useStockCounts } from "@/modules/company/stock-adjustments/services/stock-counts.service.hooks";
import { readScanQueue, useScanQueue, writeScanQueue } from "../scan-queue";
import { acceptedScanResults, type TScanContextType, type TScanLookup } from "../scanner.types";
import { useLookupCode, useSendScans } from "../services/scanner.service.hooks";
import { CameraScanner } from "./CameraScanner";

type TScannerSectionProps = {
  companyId: string;
  base: string;
  canOpenProducts: boolean;
};

const contextLabels: Record<TScanContextType, string> = {
  RECEIVING: "Receiving",
  STOCK_COUNT: "Stock count",
};

export function ScannerSection(props: TScannerSectionProps) {
  const { companyId, base, canOpenProducts } = props;
  const queue = useScanQueue(companyId);
  const lookup = useLookupCode();
  const { mutateAsync: sendScansNow, isPending: sendingNow } = useSendScans();
  const arrivalsQuery = useArrivals();
  const countsQuery = useStockCounts();

  const [code, setCode] = useState("");
  const [found, setFound] = useState<{ code: string; result: TScanLookup } | null>(null);
  const [unknown, setUnknown] = useState<string | null>(null);
  const [contextType, setContextType] = useState<TScanContextType | "">("");
  const [contextId, setContextId] = useState("");
  const [quantity, setQuantity] = useState("1");
  const sending = useRef(false);

  const arrivals = arrivalsQuery.data ?? [];
  const counts = (countsQuery.data?.pages.flatMap((page) => page.data) ?? []).filter(
    (count) => count.status === "OPEN",
  );
  const contextOptions =
    contextType === "RECEIVING"
      ? arrivals.map((arrival) => ({
          id: arrival.purchaseOrder.id,
          label: `${arrival.purchaseOrder.poNumber} · ${arrival.supplier.name}`,
        }))
      : contextType === "STOCK_COUNT"
        ? counts.map((count) => ({
            id: count.id,
            label: `${count.countNumber} · ${count.warehouse.name}`,
          }))
        : [];

  // Sends everything waiting. A broken connection leaves the queue as it is, so nothing is lost
  // and the next try sends the same scans again; the server counts each `clientScanId` once.
  const flush = useCallback(async () => {
    const waiting = readScanQueue(companyId).filter((scan) => !scan.problem);
    if (sending.current || waiting.length === 0 || !navigator.onLine) return;
    sending.current = true;
    try {
      const results = await sendScansNow(waiting);
      const resultById = new Map(results.map((result) => [result.clientScanId, result.result]));
      writeScanQueue(
        companyId,
        readScanQueue(companyId).flatMap((scan) => {
          const result = resultById.get(scan.clientScanId);
          if (!result) return [scan];
          if (acceptedScanResults.includes(result)) return [];
          return [{ ...scan, problem: result }];
        }),
      );
    } catch {
      // Still offline or the server is busy: the scans stay on the phone.
    } finally {
      sending.current = false;
    }
  }, [companyId, sendScansNow]);

  useEffect(() => {
    void flush();
    window.addEventListener("online", flush);
    return () => window.removeEventListener("online", flush);
  }, [flush]);

  const search = (value: string) => {
    const wanted = value.trim();
    if (!wanted) return;
    setCode(wanted);
    setFound(null);
    setUnknown(null);
    lookup.mutate(wanted, {
      onSuccess: (result) => setFound({ code: wanted, result }),
      onError: (error) => {
        if (isApiError(error) && error.kind === "not-found") setUnknown(wanted);
        else toast.error("The lookup failed", { description: error.message });
      },
    });
  };

  const quantityValue = Number(quantity);
  const canScan =
    found?.result.product != null &&
    contextType !== "" &&
    contextId !== "" &&
    Number.isInteger(quantityValue) &&
    quantityValue > 0;

  const addScan = () => {
    if (!found?.result.product || contextType === "") return;
    queue.add({
      clientScanId: crypto.randomUUID(),
      contextType,
      contextId,
      code: found.code,
      quantity: quantityValue,
      scannedAt: new Date().toISOString(),
      label: found.result.product.name,
    });
    toast.success("Scan saved", { description: `${found.result.product.name} × ${quantityValue}` });
    setFound(null);
    setCode("");
    setQuantity("1");
    void flush();
  };

  const waiting = queue.scans.filter((scan) => !scan.problem);
  const rejected = queue.scans.filter((scan) => scan.problem);

  return (
    <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
      <div className="flex flex-col gap-6">
        <section
          aria-labelledby="scan-heading"
          className="flex flex-col gap-4 rounded-md border border-hairline bg-canvas p-6"
        >
          <h2 id="scan-heading" className="text-title-md">
            Find a product by its code
          </h2>
          <form
            className="flex flex-col gap-3 sm:flex-row sm:items-end"
            onSubmit={(event) => {
              event.preventDefault();
              search(code);
            }}
          >
            <div className="flex flex-1 flex-col gap-2">
              <Label htmlFor="scan-code">Barcode or product code</Label>
              <Input
                id="scan-code"
                value={code}
                autoComplete="off"
                inputMode="text"
                placeholder="2000000010007"
                onChange={(event) => setCode(event.target.value)}
              />
            </div>
            <Button type="submit" disabled={lookup.isPending || code.trim() === ""}>
              {lookup.isPending ? "Looking…" : "Find"}
            </Button>
          </form>
          <CameraScanner onCode={search} />

          {unknown && (
            <p className="rounded-sm border border-hairline p-4 text-body-sm" role="alert">
              The code {unknown} is not connected to any product. Check the digits, or search the
              product by name
              {canOpenProducts ? (
                <>
                  {" "}
                  on the{" "}
                  <Link href={`${base}/products`} className="underline">
                    products page
                  </Link>
                  , where a manager can connect the code.
                </>
              ) : (
                "; a manager can connect the code to it."
              )}
            </p>
          )}

          {found?.result.product && (
            <div className="flex flex-col gap-4 rounded-sm border border-hairline p-4">
              <div className="flex flex-col gap-1">
                <span className="text-title-sm">{found.result.product.name}</span>
                <span className="text-body-sm text-muted">
                  {found.result.product.sku}
                  {found.result.product.tracksBatch && " · tracked by batch"}
                  {found.result.shelf && ` · shelf ${found.result.shelf.code}`}
                </span>
                {canOpenProducts && (
                  <Link
                    href={`${base}/products/${found.result.product.id}`}
                    className="w-fit text-body-sm underline"
                  >
                    Open the product page
                  </Link>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="scan-context">Work</Label>
                  <Select
                    id="scan-context"
                    value={contextType}
                    onChange={(event) => {
                      setContextType(event.target.value as TScanContextType | "");
                      setContextId("");
                    }}
                  >
                    <option value="">Look only</option>
                    {Object.entries(contextLabels).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </Select>
                </div>
                {contextType !== "" && (
                  <>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="scan-target">
                        {contextType === "RECEIVING" ? "Order" : "Count"}
                      </Label>
                      <Select
                        id="scan-target"
                        value={contextId}
                        onChange={(event) => setContextId(event.target.value)}
                      >
                        <option value="">Choose</option>
                        {contextOptions.map((option) => (
                          <option key={option.id} value={option.id}>
                            {option.label}
                          </option>
                        ))}
                      </Select>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="scan-quantity">Pieces</Label>
                      <Input
                        id="scan-quantity"
                        type="number"
                        min={1}
                        inputMode="numeric"
                        value={quantity}
                        onChange={(event) => setQuantity(event.target.value)}
                      />
                    </div>
                  </>
                )}
              </div>
              {contextType !== "" && contextOptions.length === 0 && (
                <p className="text-body-sm text-muted">
                  {contextType === "RECEIVING"
                    ? "No order is waiting at the dock."
                    : "No stock count is open."}
                </p>
              )}
              {contextType !== "" && (
                <Button type="button" className="w-fit" disabled={!canScan} onClick={addScan}>
                  Save this scan
                </Button>
              )}
            </div>
          )}
        </section>
        <p className="text-body-sm text-muted">
          Picking needs the internet, because a reservation may have changed. Scan while picking on
          the{" "}
          <Link href={`${base}/picking`} className="underline">
            picking page
          </Link>
          .
        </p>
      </div>

      <section
        aria-labelledby="queue-heading"
        className="flex h-fit flex-col gap-4 rounded-md border border-hairline bg-canvas p-6"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 id="queue-heading" className="text-title-md">
            Scans on this phone
          </h2>
          <Badge variant={waiting.length > 0 ? "primary" : "neutral"}>
            {waiting.length} waiting
          </Badge>
        </div>
        <p className="text-body-sm text-muted" role="status">
          {waiting.length === 0
            ? "Everything is sent."
            : `${waiting.length} ${waiting.length === 1 ? "scan is" : "scans are"} waiting to be sent. They go out when the internet is back.`}
        </p>
        {waiting.length > 0 && (
          <>
            <ul className="flex flex-col gap-2">
              {waiting.map((scan) => (
                <li key={scan.clientScanId} className="flex flex-col text-body-sm">
                  <span className="text-title-sm">
                    {scan.label} × {scan.quantity}
                  </span>
                  <span className="text-muted">
                    {contextLabels[scan.contextType]} · {formatDate(scan.scannedAt)}
                  </span>
                </li>
              ))}
            </ul>
            <Button
              type="button"
              variant="secondary"
              className="w-fit"
              disabled={sendingNow}
              onClick={() => void flush()}
            >
              Send now
            </Button>
          </>
        )}
        {rejected.length > 0 && (
          <div className="flex flex-col gap-2">
            <h3 className="text-title-sm">Not accepted</h3>
            <ul className="flex flex-col gap-2">
              {rejected.map((scan) => (
                <li key={scan.clientScanId} className="flex items-start justify-between gap-2">
                  <span className="text-body-sm">
                    {scan.label} × {scan.quantity}
                    <span className="block text-muted">{scan.problem}</span>
                  </span>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => queue.remove(scan.clientScanId)}
                  >
                    Remove
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
