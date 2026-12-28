import { CalendarDays, Package, Printer, Rows3 } from "lucide-react";
import { PackArt } from "@/components/art/PackArt";
import { ShopArt } from "@/components/art/ShopArt";
import { TruckMark } from "@/components/art/TruckMark";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/formatDate";
import { packKindOf, toneOf } from "@/lib/packArt";
import { buildStops, countOf, type TPickChoice } from "../picking-progress";
import type { TPickLine } from "../picking.types";

type TNextPickCardProps = {
  choice: TPickChoice;
  lines: TPickLine[];
  isStarting: boolean;
  intent: { onMouseEnter: () => void; onFocus: () => void; onTouchStart: () => void };
  onOpen: () => void;
};

export function NextPickCard(props: TNextPickCardProps) {
  const { choice, lines, isStarting, intent, onOpen } = props;
  const { task, progress } = choice;
  const stops = buildStops(lines);
  const shelves = [...new Set(stops.map((stop) => stop.shelf.code))];
  const goods = [...new Set(lines.map((line) => line.product.name))].map((name) => ({
    name,
    category: null,
  }));
  const isPicked = progress.products > 0 && progress.missingPieces === 0;
  return (
    <Panel className="flex min-w-0 flex-1 flex-col overflow-hidden">
      <div className="p-5">
        <h2 className="text-display-sm">{task.shop.name}</h2>
        <p className="text-body-sm text-muted">
          {[
            task.soNumber,
            task.area,
            countOf(progress.products, "product"),
            countOf(task.pieces, "piece"),
          ]
            .filter(Boolean)
            .join(", ")}
        </p>
      </div>
      <div className="bg-primary text-on-primary">
        <div className="flex items-end justify-between gap-3 px-6 pt-5">
          <div className="pb-5">
            <p className="font-semibold">Still to pick</p>
            <p className="text-display-xl">
              {progress.missingPieces} <span className="text-body-md">of {task.pieces} pieces</span>
            </p>
          </div>
          <div className="hidden items-end gap-4 sm:flex">
            <div className="hidden w-40 rounded-md bg-canvas p-2 xl:block">
              {stops.slice(0, 2).map((stop) => (
                <div
                  key={stop.key}
                  className="flex items-center border-b border-hairline-soft last:border-0"
                >
                  {Array.from({ length: Math.min(stop.quantity, 6) }, (_, i) => (
                    <PackArt
                      key={i}
                      kind={packKindOf(stop.product.name)}
                      className={cn("size-5", toneOf(stop.product.name).art)}
                    />
                  ))}
                  {stop.quantity > 6 ? (
                    <span className="text-caption-sm text-muted">+{stop.quantity - 6}</span>
                  ) : null}
                </div>
              ))}
            </div>
            <TruckMark className="w-24" first="fill-canvas" second="fill-ink" wheel="stroke-ink" />
            <ShopArt className="w-24" awning="text-ink" goods={goods} />
          </div>
        </div>
        <div className="road h-4" />
      </div>
      <div className="grid gap-3 border-b border-hairline-soft p-4 sm:grid-cols-3">
        <div className="flex items-center gap-2">
          <Rows3 className="size-10 rounded-sm bg-primary-soft p-2 text-primary-text" />
          <div>
            <p className="font-semibold text-body-sm">
              {countOf(shelves.length, "shelf").replace("shelfs", "shelves")}
            </p>
            <p className="text-caption-sm text-muted">{shelves.join(", ") || "No shelves yet"}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Package className="size-10 rounded-sm bg-primary-soft p-2 text-primary-text" />
          <div>
            <p className="font-semibold text-body-sm">
              {progress.doneProducts} of {progress.products} products picked
            </p>
            <p className="text-caption-sm text-muted">
              {progress.donePieces} of {task.pieces} pieces taken
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <CalendarDays className="size-10 rounded-sm bg-primary-soft p-2 text-primary-text" />
          <div>
            <p className="font-semibold text-body-sm">Wanted by</p>
            <p className="text-caption-sm text-muted">
              {task.requestedDeliveryDate
                ? formatDate(task.requestedDeliveryDate)
                : "No date given"}
            </p>
          </div>
        </div>
      </div>
      <div className="grid flex-1 gap-4 p-4 sm:grid-cols-2">
        {stops.map((stop, index) => (
          <Panel key={stop.key} className="flex min-h-72 flex-col gap-4 p-4 shadow-card">
            <div className="flex gap-3">
              <span className="rounded-sm bg-primary-soft px-3 py-2 text-title-md text-primary-text">
                {stop.shelf.code}
              </span>
              <div>
                <h3 className="font-semibold">{stop.product.name}</h3>
                <p className="text-body-sm text-muted">
                  Stop {index + 1} of {stops.length}, {stop.product.sku}
                </p>
              </div>
            </div>
            <div className="flex flex-1 flex-wrap content-center gap-1" aria-hidden="true">
              {Array.from({ length: Math.min(stop.quantity, 48) }, (_, i) => (
                <PackArt
                  key={i}
                  kind={packKindOf(stop.product.name)}
                  className={cn("size-7", toneOf(stop.product.name).art)}
                />
              ))}
              {stop.quantity > 48 ? (
                <span className="text-muted">+{stop.quantity - 48}</span>
              ) : null}
            </div>
            <dl className="grid grid-cols-3 gap-3 border-t border-hairline-soft pt-3">
              <div>
                <dt className="text-caption-sm text-muted">Pieces</dt>
                <dd className="text-title-md">{stop.quantity}</dd>
              </div>
              <div>
                <dt className="text-caption-sm text-muted">Batch</dt>
                <dd className="text-title-md">{stop.batchNumber ?? "Not tracked"}</dd>
              </div>
              <div>
                <dt className="text-caption-sm text-muted">Expiry</dt>
                <dd className="text-title-sm">
                  {stop.lines[0]?.batch?.expiryDate
                    ? formatDate(stop.lines[0].batch.expiryDate)
                    : "Not provided"}
                </dd>
              </div>
            </dl>
          </Panel>
        ))}
        {stops.length === 0 ? (
          <p className="p-6 text-body-sm text-muted">
            No shelf lines were returned for this order.
          </p>
        ) : null}
      </div>
      <div className="flex flex-wrap justify-end gap-3 border-t border-hairline-soft p-4">
        <BaseButton variant="secondary" disabled={!stops.length} onClick={() => window.print()}>
          <Printer />
          Print the list
        </BaseButton>
        <BaseButton isLoading={isStarting} onClick={onOpen} {...intent}>
          {isPicked ? "Pack the order" : progress.donePieces ? "Continue picking" : "Start picking"}
        </BaseButton>
      </div>
    </Panel>
  );
}
