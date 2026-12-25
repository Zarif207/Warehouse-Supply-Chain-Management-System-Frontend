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
import { Avatar } from "@/components/Avatar";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { toneOf } from "@/lib/packArt";
import { useSupplier } from "@/modules/company/suppliers/services/suppliers.service.hooks";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { countWord, getArrivalDay, getArrivalPieces, getCartons } from "../receiving-calc";
import type { TArrival } from "../receiving.types";
import { CountSheet } from "./CountSheet";
import { PrintSheet } from "./PrintSheet";
import { ProductMark } from "./ProductMark";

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
  const tone = toneOf(arrival.supplier.name);

  return (
    <div className={cn("flex min-w-0 flex-col gap-5", className)}>
      <BaseButton variant="secondary" size="sm" className="w-fit lg:hidden" onClick={onBack}>
        <ArrowLeft aria-hidden="true" />
        Arrivals
      </BaseButton>

      <Panel className="flex flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <Avatar name={arrival.supplier.name} className={cn("size-16", tone.ground, tone.art)} />
          <div className="flex min-w-0 flex-col">
            <h2 className="text-display-lg break-words">{arrival.supplier.name}</h2>
            <p className="text-body-sm text-muted">
              {arrival.purchaseOrder.poNumber}, {products}, {formatCount(pieces)} pieces
              {day ? `, ${day.sentence}` : ""}
            </p>
          </div>
        </div>
        {/* Staff may not read supplier records, so only the owner and managers get the number. */}
        <ShowIf condition={role !== "staff"}>
          <CallSupplier supplierId={arrival.supplier.id} />
        </ShowIf>
      </Panel>

      <ArrivalFacts arrival={arrival} />

      <Panel className="overflow-hidden">
        <table className="hidden w-full text-body-sm md:table">
          <thead>
            <tr className="border-b border-hairline-soft text-left text-caption-sm text-muted">
              <th className="px-6 py-3 font-medium">Product</th>
              <th className="px-2 py-3 font-medium">Barcode</th>
              <th className="px-2 py-3 text-right font-medium">Cartons</th>
              <th className="px-2 py-3 text-right font-medium">Pieces</th>
              <th className="px-6 py-3 font-medium">Shelf</th>
            </tr>
          </thead>
          <tbody>
            {arrival.lines.map((line) => {
              const { cartons, loose } = getCartons(
                line.quantityOutstanding,
                line.product.cartonSize,
              );
              return (
                <tr
                  key={line.purchaseOrderItemId}
                  className="border-b border-hairline-soft last:border-b-0"
                >
                  <td className="px-6 py-3">
                    <span className="flex items-center gap-3">
                      <ProductMark name={line.product.name} className="size-10" />
                      {line.product.name}
                    </span>
                  </td>
                  <td className="px-2 py-3 text-muted tabular-nums">
                    {line.product.barcode ?? line.product.sku}
                  </td>
                  <td className="px-2 py-3 text-right tabular-nums">
                    {formatCount(cartons)}
                    {loose > 0 && cartons > 0 ? ` + ${loose}` : ""}
                  </td>
                  <td className="px-2 py-3 text-right font-semibold tabular-nums">
                    {formatCount(line.quantityOutstanding)}
                  </td>
                  <td className="px-6 py-3">
                    <span className="rounded-xs bg-surface-strong px-2 py-1 text-caption-sm font-semibold whitespace-nowrap">
                      {line.suggestedShelf?.code ?? "No shelf yet"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <ul className="md:hidden">
          {arrival.lines.map((line) => (
            <li
              key={line.purchaseOrderItemId}
              className="flex items-center gap-3 border-b border-hairline-soft px-4 py-3 last:border-b-0"
            >
              <ProductMark name={line.product.name} />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-title-sm break-words">{line.product.name}</span>
                <span className="text-body-sm text-muted">
                  {line.suggestedShelf ? `Goes to ${line.suggestedShelf.code}` : "No shelf yet"}
                </span>
              </span>
              <span className="text-title-md tabular-nums">
                {formatCount(line.quantityOutstanding)}
              </span>
            </li>
          ))}
        </ul>
      </Panel>

      {/* On a phone the main button stays in reach at the bottom. */}
      <Panel className="sticky bottom-3 z-10 flex flex-col gap-3 p-3 sm:flex-row md:static">
        <BaseButton size="lg" onClick={onCount}>
          Count this delivery
        </BaseButton>
        <BaseButton
          size="lg"
          variant="secondary"
          className="hidden sm:inline-flex"
          onClick={() => setPrinting(true)}
        >
          <Printer aria-hidden="true" />
          Print a count sheet
        </BaseButton>
      </Panel>

      <ShowIf condition={isPrinting}>
        <PrintSheet onDone={stopPrinting}>
          <CountSheet arrival={arrival} companyName={activeCompany.name} />
        </PrintSheet>
      </ShowIf>
    </div>
  );
}

function CallSupplier(props: { supplierId: string }) {
  const { supplierId } = props;
  const supplier = useSupplier(supplierId);
  const phone = supplier.data?.phone;
  if (!phone) return null;

  return (
    <BaseButton variant="secondary" asChild className="w-full sm:w-auto">
      <a href={`tel:${phone}`}>
        <Phone aria-hidden="true" />
        {supplier.data?.contactPerson ?? "Call"}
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
  const tracked = arrival.lines.filter((line) => line.product.tracksBatch).length;
  const all = arrival.lines.length;
  let batchText = `Needed for ${tracked} of ${countWord(all, "product")}`;
  if (tracked === 0) batchText = "Not needed";
  else if (tracked === all) {
    batchText = all === 1 ? "Needed for this product" : `Needed for all ${all} products`;
  }
  const promised = arrival.promisedDeliveryDate?.slice(0, 10);

  return (
    <div className="hidden gap-4 md:grid md:grid-cols-3">
      <Fact
        icon={Package}
        title={countWord(cartons, "carton")}
        text={loose > 0 ? countWord(loose, "loose piece") : "No loose pieces"}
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
    <Panel className="flex items-center gap-4 px-5 py-4">
      <Icon className="size-6 shrink-0 text-muted" aria-hidden="true" />
      <span className="flex min-w-0 flex-col">
        <span className="text-title-sm">{title}</span>
        <span className="text-body-sm text-muted">{text}</span>
      </span>
    </Panel>
  );
}
