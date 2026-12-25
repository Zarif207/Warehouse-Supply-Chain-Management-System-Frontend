import { Link } from "@/components/navigation/Link";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { StatusPill } from "@/components/status/StatusPill";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDayMonth } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import { getInitials } from "@/modules/company/workspace-shell/workspace-labels";
import { dhakaDay, plural } from "../money";
import type { TInvoiceRow } from "../invoices.types";

type TInvoiceWallProps = {
  invoices: TInvoiceRow[];
  base: string;
  companyName: string;
};

const lines = ["w-3/5", "w-1/2", "w-2/3", "w-2/5"];

// Each invoice as a small sheet of paper (UI-24).
export function InvoiceWall(props: TInvoiceWallProps) {
  const { invoices, base, companyName } = props;

  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {invoices.map((invoice) => (
        <li key={invoice.id}>
          <Link
            href={`${base}/invoices/${invoice.id}`}
            className="flex h-full flex-col gap-3 rounded-sm border border-hairline bg-canvas p-5 tabular-nums transition-colors hover:border-ink"
          >
            <span className="flex items-center justify-between gap-3 border-b-2 border-ink pb-3">
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-sm bg-ink text-micro font-semibold text-canvas"
              >
                {getInitials(companyName)}
              </span>
              <span className="text-caption font-semibold">{invoice.invoiceNumber}</span>
            </span>
            <span className="flex flex-col">
              <span className="text-title-md break-words">{invoice.shopName}</span>
              <span className="text-body-sm text-muted">
                {formatDayMonth(dhakaDay(invoice.createdAt))},{" "}
                {plural(invoice.lineCount, "product")}
              </span>
            </span>
            <ShowIf condition={invoice.revisionNo > 1}>
              <StatusPill tone="neutral">Revised</StatusPill>
            </ShowIf>
            <span className="hidden flex-1 flex-col gap-2 py-1 sm:flex" aria-hidden="true">
              {lines.slice(0, Math.min(invoice.lineCount, lines.length)).map((width) => (
                <span key={width} className="flex justify-between">
                  <span className={`h-1.5 rounded-full bg-surface-strong ${width}`} />
                  <span className="h-1.5 w-1/6 rounded-full bg-surface-strong" />
                </span>
              ))}
            </span>
            <span className="flex items-baseline justify-between gap-3 border-t border-ink pt-3">
              <span className="text-caption-sm text-muted">Total</span>
              <span className="text-display-md">{formatMoney(invoice.totalAmount)}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function InvoiceWallSkeleton(props: { count?: number }) {
  const { count = 8 } = props;
  return (
    <div
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      aria-busy="true"
      aria-label="Loading invoices"
    >
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} className="h-44 rounded-sm sm:h-72" />
      ))}
    </div>
  );
}
