import type { ReactNode } from "react";
import { Link } from "@/components/navigation/Link";
import { cn } from "@/lib/cn";
import { formatDayMonth } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import type { TDashboardBoard, TManagementDashboard } from "../dashboard.types";
import { BagArt, CalendarArt, ClipboardArt, PacksArt } from "../art/NeedArt";

type TNeedStripProps = {
  figures: TManagementDashboard;
  board: TDashboardBoard;
  base: string;
};

function plural(count: number, one: string, many: string) {
  return `${count} ${count === 1 ? one : many}`;
}

// What waits, runs low or must be used soon, right under the banner.
export function NeedStrip(props: TNeedStripProps) {
  const { figures, board, base } = props;
  const { counts } = figures;
  const toApprove = board.waiting.items.find((item) => item.kind === "APPROVE_PURCHASE");
  const day = board.nextExpiryDate;
  const oldBatches = counts.batchesExpired;

  return (
    <div className="grid grid-cols-1 border-t border-hairline-soft @md:grid-cols-2 @4xl:grid-cols-4">
      <Need
        art={<ClipboardArt />}
        // A manager who may not approve sees the number, without the pink that asks for work.
        label={toApprove ? "To approve" : "Waiting for the owner"}
        isForOthers={!toApprove}
        count={counts.purchaseOrdersWaitingForApproval}
        value={plural(counts.purchaseOrdersWaitingForApproval, "order", "orders")}
        note={toApprove?.party ?? "Not yet approved"}
        calmNote="No purchase order waits"
        href={`${base}/purchase-orders`}
      />
      <Need
        art={<BagArt />}
        label="To confirm"
        count={counts.salesOrdersPending}
        value={plural(counts.salesOrdersPending, "order", "orders")}
        note={formatMoney(board.pendingAmount)}
        calmNote="No shop order waits"
        href={`${base}/sales-orders?show=PENDING`}
      />
      <Need
        art={<PacksArt products={board.lowProducts} />}
        label="Running low"
        count={counts.lowStock}
        value={plural(counts.lowStock, "product", "products")}
        note={board.lowProducts.map((product) => product.name).join(", ")}
        calmNote="Enough of everything"
        href={`${base}/products?show=low`}
      />
      <Need
        art={<CalendarArt day={day ? String(Number(day.slice(8, 10))) : "0"} />}
        label={oldBatches > 0 ? "Expired or soon" : "Use soon"}
        count={counts.batchesExpiringSoon + oldBatches}
        value={plural(counts.batchesExpiringSoon + oldBatches, "batch", "batches")}
        note={
          oldBatches > 0
            ? `${oldBatches} already expired`
            : day
              ? `First on ${formatDayMonth(day)}`
              : ""
        }
        calmNote="Nothing expires soon"
        href={`${base}/inventory?show=expiry`}
      />
    </div>
  );
}

type TNeedProps = {
  art: ReactNode;
  label: string;
  count: number;
  value: string;
  note: string;
  // Said instead when the count is 0.
  calmNote: string;
  href: string;
  isForOthers?: boolean;
};

function Need(props: TNeedProps) {
  const { art, label, count, value, note, calmNote, href, isForOthers = false } = props;
  const isCalm = count === 0;

  return (
    <Link
      href={href}
      className="group flex min-w-0 items-center gap-3.5 border-hairline-soft px-5 py-4 @4xl:@max-5xl:gap-2.5 @4xl:@max-5xl:px-3.5 not-first:border-t hover:bg-surface-soft focus-visible:-outline-offset-2 @md:border-t-0! @md:odd:border-r @md:nth-3:border-t! @md:nth-4:border-t! @4xl:border-t-0! @4xl:nth-2:border-r"
    >
      <span
        className={cn(
          "flex size-16 shrink-0 items-center justify-center rounded-md @4xl:@max-5xl:size-13",
          isCalm || isForOthers
            ? "bg-surface-strong text-muted-soft"
            : "bg-picture-pink text-primary",
        )}
      >
        {art}
      </span>
      <span className="flex min-w-0 flex-col text-caption-sm text-muted">
        <span className="underline-offset-4 group-hover:underline">{label}</span>
        <span className="truncate text-fact text-ink">{isCalm ? "None" : value}</span>
        <span className="line-clamp-2">{isCalm ? calmNote : note}</span>
      </span>
    </Link>
  );
}
