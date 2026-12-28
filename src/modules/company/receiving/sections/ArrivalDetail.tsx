import {
  ArrowLeft,
  CalendarDays,
  Package,
  Phone,
  Printer,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { useCallback, useState } from "react";
import { PackArt } from "@/components/art/PackArt";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { packKindOf, toneOf } from "@/lib/packArt";
import { useSupplier } from "@/modules/company/suppliers/services/suppliers.service.hooks";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { countWord, getArrivalDay, getArrivalPieces, getCartons } from "../receiving-calc";
import type { TArrival, TReceivingLine } from "../receiving.types";
import { ArrivalBanner } from "./ArrivalBanner";
import { CountSheet } from "./CountSheet";
import { PrintSheet } from "./PrintSheet";
import { ProductMark } from "./ProductMark";

// Packs drawn on one product card; the rest are written as a number.
const PACKS_DRAWN = 40;

type TArrivalDetailProps = {
  arrival: TArrival;
  today: string;
  onCount: () => void;
  // Phones show one view at a time, so the open delivery needs a way back to the list.
  onBack: () => void;
  className?: string;
};

export function ArrivalDetail(props: TArrivalDetailProps) {
  const { arrival, today, onCount, onBack, className } = props;
  const { role, activeCompany } = useWorkspaceSession();
  const [isPrinting, setPrinting] = useState(false);
  const stopPrinting = useCallback(() => setPrinting(false), []);
  const pieces = getArrivalPieces(arrival);
  const products = countWord(arrival.lines.length, "product");
  const day = getArrivalDay(arrival, today);

  return (
    <Panel className={cn("flex flex-col border-0 shadow-card", className)}>
      <header className="flex flex-col gap-3 px-4 py-4 sm:px-6">
        <BaseButton variant="secondary" size="sm" className="w-fit lg:hidden" onClick={onBack}>
          <ArrowLeft aria-hidden="true" />
          Arrivals
        </BaseButton>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h2 className="text-display-lg font-semibold break-words">{arrival.supplier.name}</h2>
            <p className="text-body-sm text-muted">
              {arrival.purchaseOrder.poNumber}, {products}, {countWord(pieces, "piece")}
              {day ? `, ${day.sentence}` : ""}
            </p>
          </div>
          {/* Staff may not read supplier records, so only the owner and managers get the number. */}
          <ShowIf condition={role !== "staff"}>
            <CallSupplier supplierId={arrival.supplier.id} />
          </ShowIf>
        </div>
      </header>

      <ArrivalBanner pieces={pieces} lines={arrival.lines} />
      <ArrivalFacts arrival={arrival} />

      <ul className={cn("grid gap-4 p-4 sm:px-6", arrival.lines.length > 1 && "md:grid-cols-2")}>
        {arrival.lines.map((line) => (
          <ProductCard key={line.purchaseOrderItemId} line={line} />
        ))}
      </ul>

      {/* On a phone the main button stays in reach at the bottom. */}
      <div className="sticky bottom-3 z-10 flex justify-end gap-3 rounded-md border-t border-hairline-soft bg-canvas p-3 sm:px-6 md:static md:py-4">
        <BaseButton
          variant="secondary"
          className="hidden sm:inline-flex"
          onClick={() => setPrinting(true)}
        >
          <Printer aria-hidden="true" />
          Print a count sheet
        </BaseButton>
        <BaseButton className="max-sm:w-full" onClick={onCount}>
          Count this delivery
        </BaseButton>
      </div>

      <ShowIf condition={isPrinting}>
        <PrintSheet onDone={stopPrinting}>
          <CountSheet arrival={arrival} companyName={activeCompany.name} />
        </PrintSheet>
      </ShowIf>
    </Panel>
  );
}

export function ArrivalDetailSkeleton(props: { className?: string }) {
  const { className } = props;
  return (
    <Panel
      aria-busy="true"
      className={cn("flex flex-col gap-4 border-0 px-4 py-4 shadow-card sm:px-6", className)}
    >
      <div className="flex flex-col gap-2">
        <Skeleton className="h-6 w-56" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>
      <Skeleton className="h-28 w-full" />
      <div className="grid grid-cols-3 gap-4">
        {[0, 1, 2].map((fact) => (
          <Skeleton key={fact} className="h-12" />
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Skeleton className="h-56" />
        <Skeleton className="h-56" />
      </div>
      <Skeleton className="h-12 w-52 self-end rounded-full" />
    </Panel>
  );
}

function CallSupplier(props: { supplierId: string }) {
  const { supplierId } = props;
  const supplier = useSupplier(supplierId);
  const phone = supplier.data?.phone;
  if (!phone) return null;

  return (
    <BaseButton variant="secondary" size="sm" asChild className="w-full sm:w-auto">
      <a href={`tel:${phone}`}>
        <Phone aria-hidden="true" />
        Call {supplier.data?.contactPerson ?? "the supplier"}
      </a>
    </BaseButton>
  );
}

// Three facts to check before the truck is opened.
function ArrivalFacts(props: { arrival: TArrival }) {
  const { arrival } = props;
  let cartons = 0;
  let loose = 0;
  for (const line of arrival.lines) {
    const split = getCartons(line.quantityOutstanding, line.product.cartonSize);
    cartons += split.cartons;
    loose += split.loose;
  }
  const loosePieces = loose > 0 ? countWord(loose, "loose piece") : "No loose pieces";
  const isPacked = arrival.lines.some((line) => line.product.cartonSize > 1);
  const tracked = arrival.lines.filter((line) => line.product.tracksBatch).length;
  const all = arrival.lines.length;
  let batchText = `Needed for ${tracked} of ${countWord(all, "product")}`;
  if (tracked === 0) batchText = "Not needed";
  else if (tracked === all) {
    batchText = all === 1 ? "Needed for this product" : `Needed for all ${all} products`;
  }
  const promised = arrival.promisedDeliveryDate?.slice(0, 10);

  return (
    <div className="hidden flex-wrap gap-x-4 gap-y-3 border-b border-hairline-soft px-4 py-4 sm:px-6 md:flex">
      <Fact
        icon={Package}
        title={cartons > 0 ? countWord(cartons, "carton") : loosePieces}
        text={cartons > 0 ? loosePieces : isPacked ? "No full carton" : "Not packed in cartons"}
      />
      <Fact icon={CalendarDays} title="Batch and expiry" text={batchText} />
      <Fact
        icon={Truck}
        title={promised ? `Promised for ${formatDate(promised)}` : "No promised day"}
        text={
          arrival.status === "PARTLY_RECEIVED"
            ? "Part of this order has already come"
            : "Nothing has come yet"
        }
      />
    </div>
  );
}

function Fact(props: { icon: LucideIcon; title: string; text: string }) {
  const { icon: Icon, title, text } = props;
  return (
    <div className="flex min-w-52 flex-1 items-center gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-primary-soft text-primary-text">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="text-title-sm">{title}</span>
        <span className="text-body-sm text-muted">{text}</span>
      </span>
    </div>
  );
}

// One product on the truck: the packs, then how many and where they go.
function ProductCard(props: { line: TReceivingLine }) {
  const { line } = props;
  const { name, sku, cartonSize } = line.product;
  const pieces = line.quantityOutstanding;
  const { cartons, loose } = getCartons(pieces, cartonSize);
  const tone = toneOf(name);
  const figures = [
    ...(cartonSize > 1
      ? [
          {
            label: "Cartons",
            value: `${formatCount(cartons)}${loose > 0 && cartons > 0 ? ` + ${loose}` : ""}`,
          },
        ]
      : []),
    { label: "Pieces", value: formatCount(pieces) },
    { label: "Shelf", value: line.suggestedShelf?.code ?? "No shelf yet" },
  ];

  return (
    <li className="flex min-w-0 flex-col justify-between gap-4 rounded-md p-4 shadow-card">
      <div className="flex min-w-0 items-center gap-3">
        <ProductMark name={name} className="size-11" artClassName="size-7" />
        <div className="min-w-0">
          <h3 className="text-title-sm break-words">{name}</h3>
          <p className="text-caption-sm text-muted">{sku}</p>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="flex min-h-16 flex-wrap content-center items-center gap-1 border-b border-hairline-soft pb-2"
      >
        {Array.from({ length: Math.min(pieces, PACKS_DRAWN) }, (_, position) => (
          <PackArt key={position} kind={packKindOf(name)} className={cn("size-6", tone.art)} />
        ))}
        <ShowIf condition={pieces > PACKS_DRAWN}>
          <span className="text-caption-sm text-muted">+{formatCount(pieces - PACKS_DRAWN)}</span>
        </ShowIf>
      </div>
      <dl className="flex gap-4">
        {figures.map((figure) => (
          <div key={figure.label} className="min-w-0 flex-1">
            <dt className="text-caption-sm text-muted">{figure.label}</dt>
            <dd className="text-fact break-words tabular-nums">{figure.value}</dd>
          </div>
        ))}
      </dl>
    </li>
  );
}
