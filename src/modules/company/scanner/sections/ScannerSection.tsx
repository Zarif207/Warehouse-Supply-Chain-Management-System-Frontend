"use client";

import { ArrowRight, Check, PackageSearch, ScanBarcode, Smartphone } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Link } from "@/components/navigation/Link";
import { Badge } from "@/components/ui/badge";
import { BaseButton as Button } from "@/components/reusable-components/buttons/BaseButton";
import { Panel } from "@/components/Panel";
import { ProductTile } from "@/components/art/ProductTile";
import { PackArt } from "@/components/art/PackArt";
import { TruckMark } from "@/components/art/TruckMark";
import { Skeleton } from "@/components/ui/skeleton";
import { packKindOf, toneOf } from "@/lib/packArt";
import { cn } from "@/lib/cn";
import { CameraView } from "@/modules/company/receiving/putaway/sections/CameraView";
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
    <div className="grid gap-4 lg:grid-cols-5">
      <Panel className="flex flex-col gap-5 p-5 lg:col-span-2">
        <CameraView onCode={search} startOn={false} fullWidth />
        <form
          className="flex flex-col gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            search(code);
          }}
        >
          <div className="flex flex-1 flex-col gap-2">
            <Label htmlFor="scan-code">Barcode or product code</Label>
            <div className="relative flex items-center">
              <ScanBarcode className="absolute left-4 size-5 text-muted" />
              <Input
                className="w-full rounded-full pr-24 pl-12"
                id="scan-code"
                value={code}
                autoComplete="off"
                inputMode="text"
                placeholder="Scan or type the code"
                onChange={(event) => setCode(event.target.value)}
              />
              <Button
                type="submit"
                size="sm"
                variant="soft"
                className="absolute right-2 bg-primary-soft text-primary-text"
                disabled={lookup.isPending || code.trim() === ""}
              >
                Find
              </Button>
            </div>
          </div>
        </form>
        <p className="mt-auto border-t border-hairline-soft pt-4 text-body-sm text-muted">
          Picking needs the internet, because a reservation may have changed. Scan while picking on
          the{" "}
          <Link href={`${base}/picking`} className="font-semibold text-primary-text">
            picking page
          </Link>
          .
        </p>
      </Panel>
      <div className="flex min-w-0 flex-col gap-4 lg:col-span-3">
        <Panel className="flex min-h-96 flex-1 flex-col gap-4 p-6">
          {lookup.isPending ? <Skeleton className="min-h-80 flex-1 rounded-md" /> : null}
          {!lookup.isPending && !found && !unknown ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-5 text-center">
              <div className="flex gap-6">
                <Pallet name="Rice" count={7} />
                <Pallet name="Flour" count={7} />
              </div>
              <h2 className="text-title-md">Nothing scanned yet</h2>
              <p className="text-body-sm text-muted">
                Scan a pack or type its code. The product shows here.
              </p>
            </div>
          ) : null}
          {unknown && (
            <div
              className="flex flex-1 flex-col items-center justify-center gap-4 text-center"
              role="alert"
            >
              <PackageSearch className="size-28 text-muted-soft" />
              <h2 className="text-title-md">No product has this code</h2>
              <p className="text-title-md text-primary-text">{unknown}</p>
              <p className="text-body-sm text-muted">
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
            </div>
          )}

          {found && !found.result.product ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
              <h2 className="text-title-md">
                {found.result.shelf ? `Shelf ${found.result.shelf.code}` : "No product connected"}
              </h2>
              <p className="text-muted">{found.code}</p>
              {found.result.batch ? <p>Batch {found.result.batch.batchNumber}</p> : null}
            </div>
          ) : null}
          {found?.result.product && (
            <div className="flex flex-1 flex-col gap-4">
              <div className="flex flex-wrap items-center gap-4">
                <ProductTile name={found.result.product.name} className="size-24" />
                <div className="flex flex-col gap-1">
                  <span className="text-caption-sm font-semibold text-success">Found</span>
                  <span className="text-display-sm">{found.result.product.name}</span>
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
                <div className="ml-auto flex flex-col items-center gap-1">
                  <ScanBarcode className="h-12 w-24" />
                  <span className="text-caption-sm">{found.code}</span>
                </div>
              </div>
              <div className="flex min-h-52 flex-1 items-center justify-evenly gap-4 rounded-md bg-surface-soft p-4">
                <Pallet
                  name={found.result.product.name}
                  count={Math.min(Math.max(1, Math.floor(quantityValue) || 1), 12)}
                />
                <ArrowRight className="size-8 shrink-0 text-muted-soft" />
                <div className="flex flex-col items-center gap-2 text-center">
                  <TruckMark
                    first="fill-primary"
                    second="fill-ink"
                    wheel="stroke-ink"
                    className="w-32"
                  />
                  <span className="text-body-sm font-semibold">
                    {contextOptions.find((option) => option.id === contextId)?.label ??
                      "Choose work below"}
                  </span>
                </div>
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
                        placeholder="0"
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
                <Button
                  type="button"
                  className="ml-auto w-fit"
                  disabled={!canScan}
                  onClick={addScan}
                >
                  Save this scan
                </Button>
              )}
            </div>
          )}
        </Panel>
        <Panel aria-labelledby="queue-heading" className="flex min-h-36 flex-col gap-4 p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 id="queue-heading" className="flex items-center gap-2 text-title-md">
              <Smartphone className="size-5" /> Scans on this phone
            </h2>
            <Badge variant={waiting.length > 0 ? "primary" : "neutral"}>
              {waiting.length} waiting
            </Badge>
          </div>
          <p
            className={cn(
              "flex items-center gap-2 text-body-sm",
              waiting.length === 0 ? "text-success" : "text-muted",
            )}
            role="status"
          >
            {waiting.length === 0 ? <Check className="size-5" /> : null}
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
        </Panel>
      </div>
    </div>
  );
}

function Pallet(props: { name: string; count: number }) {
  const { name, count } = props;
  const tone = toneOf(name);
  return (
    <div aria-hidden="true" className="flex w-36 max-w-full flex-col items-center">
      <div className="flex flex-wrap justify-center">
        {Array.from({ length: count }, (_, index) => (
          <PackArt key={index} kind={packKindOf(name)} className={cn("size-9", tone.art)} />
        ))}
      </div>
      <div className="h-2 w-full rounded-xs bg-pack-brown" />
      <div className="flex w-full justify-between px-2">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2 w-7 rounded-b-xs bg-pack-brown" />
        ))}
      </div>
    </div>
  );
}
