import { ErrorState } from "@/components/ErrorState";
import { Panel } from "@/components/Panel";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { formatDayMonth } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { addMoney, formatMoney } from "@/lib/money";
import { dhakaDay } from "../money";
import type { TInvoiceRow } from "../invoices.types";

type TInvoiceChartProps = {
  // Oldest first, the last one is today.
  days: string[];
  today: string;
  invoices: TInvoiceRow[] | undefined;
  error: unknown;
  onRetry: () => void;
  chosen: string;
  onChoose: (day: string) => void;
};

// A phone shows the last seven days.
const PHONE_DAYS = 7;

export function InvoiceChart(props: TInvoiceChartProps) {
  const { days, today, invoices, error, onRetry, chosen, onChoose } = props;

  const totals = days.map((day) =>
    addMoney(
      "0.00",
      ...(invoices ?? [])
        .filter((invoice) => dhakaDay(invoice.createdAt) === day)
        .map((invoice) => invoice.totalAmount),
    ),
  );
  const top = roundUp(Math.max(...totals.map(Number)));

  return (
    <Panel className="flex flex-col gap-4 px-4 py-5 sm:px-6">
      <div>
        <h2 className="text-title-md">Invoices by day</h2>
        <p className="text-body-sm text-muted">In BDT. Tap a day to see its invoices.</p>
      </div>
      {error ? (
        <ErrorState error={error} onRetry={onRetry} className="min-h-52 py-4" />
      ) : (
        <CustomSuspense isLoading={invoices === undefined} fallback={<ChartSkeleton />}>
          <div className="flex gap-3">
            <div
              className="flex h-44 flex-col justify-between text-right text-micro text-muted tabular-nums"
              aria-hidden="true"
            >
              <span>{formatCount(top)}</span>
              <span>{formatCount(top / 2)}</span>
              <span>0</span>
            </div>
            <ul className="flex min-w-0 flex-1 items-stretch">
              {days.map((day, index) => (
                <li
                  key={day}
                  className={cn(
                    "min-w-0 flex-1 flex-col",
                    index < days.length - PHONE_DAYS ? "hidden md:flex" : "flex",
                  )}
                >
                  <button
                    type="button"
                    aria-pressed={chosen === day}
                    aria-label={`${formatDayMonth(day)}, ${formatMoney(totals[index])} invoiced`}
                    onClick={() => onChoose(chosen === day ? "" : day)}
                    className={cn(
                      "flex cursor-pointer flex-col items-center gap-2 rounded-sm pb-1 hover:bg-surface-soft",
                      chosen === day && "bg-surface-strong hover:bg-surface-strong",
                    )}
                  >
                    <span className="flex h-44 w-full items-end justify-center border-b border-border-strong">
                      <span
                        className="w-3 rounded-t-xs bg-info sm:w-6"
                        // The height is the share of the largest day.
                        style={{ height: `${(Number(totals[index]) / top) * 100}%` }}
                      />
                    </span>
                    <span
                      className={cn(
                        "text-center text-micro whitespace-nowrap max-sm:w-min max-sm:whitespace-normal",
                        chosen === day ? "font-semibold text-ink" : "text-muted",
                      )}
                    >
                      {day === today ? "Today" : formatDayMonth(day)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </CustomSuspense>
      )}
    </Panel>
  );
}

// The next round number above the largest day: 1, 2 or 5 with zeros.
function roundUp(value: number) {
  if (value <= 0) return 1000;
  const step = 10 ** Math.floor(Math.log10(value));
  const lead = [1, 2, 5, 10].find((size) => size * step >= value) ?? 10;
  return lead * step;
}

function ChartSkeleton() {
  return (
    <div className="flex h-52 items-end gap-3" aria-busy="true" aria-label="Loading the chart">
      {["h-20", "h-36", "h-16", "h-28", "h-44", "h-24", "h-32"].map((height) => (
        <Skeleton key={height} className={cn("flex-1 rounded-t-sm rounded-b-none", height)} />
      ))}
    </div>
  );
}
