"use client";

import { ScanBarcode, TriangleAlert, WifiOff } from "lucide-react";
import { useRef, useState, useSyncExternalStore } from "react";
import { FormError } from "@/components/form/FormField";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { Skeleton } from "@/components/ui/skeleton";
import { packKindOf, toneOf } from "@/lib/packArt";
import { useWarehouseMap } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import { matchesCode, type TPickStop } from "../picking-progress";
import { usePick, useStartPicking } from "../services/picking.service.hooks";
import { ProductTile } from "./ProductTile";
import { QuantityStepper } from "./QuantityStepper";
import { RackView } from "./RackView";
import { ScanField } from "./ScanField";
import { StopList } from "./StopList";
import { TakeButton } from "./TakeButton";

type TPickWalkProps = { salesOrderId: string; orderStatus: string; stops: TPickStop[] };

type TScan = { key: string; code: string; isRight: boolean; message: string };

export function PickWalk(props: TPickWalkProps) {
  const { salesOrderId, orderStatus, stops } = props;
  const open = stops.filter((stop) => stop.remaining > 0);
  const [chosenKey, setChosenKey] = useState<string | null>(null);
  const [typed, setTyped] = useState<{ key: string; value: number } | null>(null);
  const [scan, setScan] = useState<TScan | null>(null);
  const [isScanning, setScanning] = useState(false);
  const scanIds = useRef(new Map<string, string>());
  const isOnline = useIsOnline();
  const start = useStartPicking();
  const pick = usePick();

  const current = open.find((stop) => stop.key === chosenKey) ?? open[0];
  const map = useWarehouseMap(current?.warehouseId ?? "", !!current);
  if (!current) return null;

  const quantity = Math.min(
    typed?.key === current.key ? typed.value : current.remaining,
    current.remaining,
  );
  const scanned = scan?.key === current.key ? scan : null;
  const isWrong = scanned?.isRight === false;
  const rack = map.data?.zones
    .flatMap((zone) => zone.racks)
    .find((item) => item.shelves.some((shelf) => shelf.id === current.shelf.id));
  const sameRack = open.filter(
    (stop) => stop.key !== current.key && rack?.shelves.some((shelf) => shelf.id === stop.shelf.id),
  );
  const later = open.filter((stop) => stop.key !== current.key && !sameRack.includes(stop));
  const step = stops.indexOf(current) + 1;
  const error = pick.error ?? start.error;

  const choose = (stop: TPickStop) => {
    pick.reset();
    setScanning(false);
    setChosenKey(stop.key);
  };

  const check = (code: string) => {
    const isRight = matchesCode(current.product, code);
    const other = stops.find((stop) => matchesCode(stop.product, code));
    setScan({
      key: current.key,
      code,
      isRight,
      message: isRight
        ? "Right product."
        : `This is not ${current.product.name}.${other ? ` It is ${other.product.name}.` : ""}`,
    });
    if (isRight) navigator.vibrate?.(60);
  };

  // The same press sent twice carries the same id, so the pieces are counted once.
  const scanIdFor = (lineId: string, alreadyPicked: number, amount: number) => {
    const key = `${lineId}:${alreadyPicked}:${amount}`;
    const id = scanIds.current.get(key) ?? crypto.randomUUID();
    scanIds.current.set(key, id);
    return id;
  };

  const take = async () => {
    try {
      if (orderStatus === "CONFIRMED") await start.mutateAsync(salesOrderId);
      let left = quantity;
      for (const line of current.lines) {
        const amount = Math.min(line.quantity - line.pickedQuantity, left);
        if (amount <= 0) continue;
        await pick.mutateAsync({
          lineId: line.id,
          quantity: amount,
          code: scanned?.isRight ? scanned.code : undefined,
          clientScanId: scanIdFor(line.id, line.pickedQuantity, amount),
        });
        left -= amount;
      }
      setScanning(false);
    } catch {
      // The message is shown under the button.
    }
  };

  const button = (
    <TakeButton
      quantity={quantity}
      isTaking={pick.isPending || start.isPending}
      isPaused={!isOnline || isWrong}
      onTake={() => void take()}
    />
  );

  return (
    <div className="grid items-start gap-5 lg:grid-cols-5">
      <Panel className="flex flex-col gap-4 p-3 sm:p-5 lg:col-span-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-title-md font-semibold">
            {rack ? `You stand in front of rack ${rack.code}` : `Go to shelf ${current.shelf.code}`}
          </h2>
          <span className="text-caption-sm text-muted">
            Step {step} of {stops.length} on this walk
          </span>
        </div>
        {map.isPending ? (
          <Skeleton className="h-96 w-full" />
        ) : rack ? (
          <RackView
            rack={rack}
            shelfId={current.shelf.id}
            take={quantity}
            packKind={packKindOf(current.product.name)}
            packColor={toneOf(current.product.name).art}
            isWrong={isWrong}
          />
        ) : (
          <p className="rounded-sm bg-surface-soft px-4 py-8 text-center text-body-md">
            Take {quantity} from shelf <strong>{current.shelf.code}</strong>.
          </p>
        )}
      </Panel>

      <div className="flex min-w-0 flex-col gap-3 lg:col-span-2">
        <Panel className="flex flex-col gap-4 p-4 sm:p-5">
          <div className="flex items-center gap-4">
            <ProductTile name={current.product.name} className="size-18" />
            <div className="flex min-w-0 flex-col">
              <h3 className="text-display-sm font-semibold break-words">{current.product.name}</h3>
              <p className="text-body-sm text-muted">
                {current.batchNumber ? `Batch ${current.batchNumber}` : current.product.sku}
              </p>
            </div>
          </div>
          <QuantityStepper
            value={quantity}
            max={current.remaining}
            label={`Pieces of ${current.product.name} taken`}
            onChange={(value) => setTyped({ key: current.key, value })}
          />
          <SmoothResizeWrapper>
            <ShowIf condition={!isOnline}>
              <p
                role="alert"
                className="flex items-center gap-2 rounded-sm bg-warning-soft px-4 py-3 text-body-sm text-warning"
              >
                <WifiOff className="size-5 shrink-0" aria-hidden="true" />
                No internet. Picking is paused.
              </p>
            </ShowIf>
            <ShowIf condition={isWrong}>
              <p
                role="alert"
                className="flex items-center gap-2 rounded-sm bg-error-soft px-4 py-3 text-body-sm text-error-strong"
              >
                <TriangleAlert className="size-5 shrink-0" aria-hidden="true" />
                {scanned?.message}
              </p>
            </ShowIf>
          </SmoothResizeWrapper>
          <div className="hidden lg:block">{button}</div>
          <FormError message={error?.message ?? ""} />
          <BaseButton
            variant="secondary"
            size="lg"
            aria-expanded={isScanning}
            onClick={() => {
              // Closing the scanner also lifts the block of a wrong product.
              if (isScanning) setScan(null);
              setScanning(!isScanning);
            }}
          >
            <ScanBarcode aria-hidden="true" />
            {isScanning ? "Close the scanner" : "Scan the product"}
          </BaseButton>
          <SmoothResizeWrapper>
            <ShowIf condition={isScanning}>
              <ScanField
                label="Barcode or product code"
                hint={scanned?.isRight ? scanned.message : undefined}
                onCode={check}
              />
            </ShowIf>
          </SmoothResizeWrapper>
        </Panel>
        <StopList title="On the same rack" stops={sameRack} onChoose={choose} />
        <StopList
          title={later[0] ? `Next, from shelf ${later[0].shelf.code}` : ""}
          stops={later}
          onChoose={choose}
        />
      </div>

      <Panel className="sticky bottom-0 z-10 p-3 shadow-float lg:hidden">{button}</Panel>
    </div>
  );
}

function useIsOnline() {
  return useSyncExternalStore(
    (notify) => {
      window.addEventListener("online", notify);
      window.addEventListener("offline", notify);
      return () => {
        window.removeEventListener("online", notify);
        window.removeEventListener("offline", notify);
      };
    },
    () => navigator.onLine,
    () => true,
  );
}
