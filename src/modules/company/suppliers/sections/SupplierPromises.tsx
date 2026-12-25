import { Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { formatDayMonth } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import { dateOfDay, type TOrderPromise } from "../order-promises";

type TSupplierPromisesProps = {
  supplierName: string;
  promises: TOrderPromise[];
  today: number;
};

const barColors: Record<TOrderPromise["kind"], string> = {
  arrived: "bg-success",
  promised: "bg-info",
  silent: "bg-border-strong",
  declined: "bg-error-strong",
};

// One line per order, from the day it was sent to the day it came. A phone gets the dates in words.
export function SupplierPromises(props: TSupplierPromisesProps) {
  const { supplierName, promises, today } = props;

  if (promises.length === 0) {
    return (
      <PromisePanel supplierName={supplierName}>
        <p className="py-8 text-center text-body-md text-muted">
          You have not ordered from {supplierName} yet
        </p>
      </PromisePanel>
    );
  }

  return (
    <PromisePanel supplierName={supplierName} legend={<Legend />}>
      <div className="hidden md:block">
        <Chart promises={promises} today={today} />
      </div>
      <ul className="flex flex-col gap-3 md:hidden">
        {promises.map((promise) => (
          <li
            key={promise.id}
            className="flex flex-col gap-1 rounded-sm border border-hairline p-4"
          >
            <span className="flex justify-between gap-3 text-title-sm font-semibold">
              {promise.poNumber}
              <span className="tabular-nums">{formatMoney(promise.totalAmount)}</span>
            </span>
            <span className="flex items-center gap-2 text-body-sm">
              <span
                className={cn("size-2.5 shrink-0 rounded-full", barColors[promise.kind])}
                aria-hidden="true"
              />
              {promise.note}
            </span>
            <span className="text-body-sm text-muted">{datesInWords(promise)}</span>
          </li>
        ))}
      </ul>
    </PromisePanel>
  );
}

function datesInWords(promise: TOrderPromise) {
  const sent = `Sent ${formatDayMonth(dateOfDay(promise.startDay))}`;
  const wanted =
    promise.wantedDay === null ? "" : `, wanted ${formatDayMonth(dateOfDay(promise.wantedDay))}`;
  const came =
    promise.kind === "arrived" ? `, came ${formatDayMonth(dateOfDay(promise.endDay))}` : "";
  return `${sent}${wanted}${came}`;
}

function Chart(props: { promises: TOrderPromise[]; today: number }) {
  const { promises, today } = props;
  const wanted = promises.flatMap((promise) =>
    promise.wantedDay === null ? [] : promise.wantedDay,
  );
  const first = Math.min(...promises.map((promise) => promise.startDay), ...wanted) - 1;
  const last = Math.max(today, ...promises.map((promise) => promise.endDay + 1), ...wanted) + 1;
  const at = (day: number) => ((day - first) / (last - first)) * 100;
  const step = Math.max(1, Math.ceil((last - first) / 7));
  const ticks: number[] = [];
  for (let day = first + 1; day < last; day += step) {
    if (Math.abs(day - today) * 2 > step) ticks.push(day);
  }
  ticks.push(today);

  return (
    <div className="flex flex-col">
      <ul className="relative border-t border-hairline-soft">
        <li aria-hidden="true" className="absolute inset-y-0 right-4 left-32">
          {ticks.map((day) => (
            <span
              key={day}
              className={cn(
                "absolute inset-y-0 w-px",
                day === today ? "bg-primary" : "bg-hairline-soft",
              )}
              style={{ left: `${at(day)}%` }}
            />
          ))}
        </li>
        {promises.map((promise) => {
          const left = at(promise.startDay);
          const width = at(Math.max(promise.endDay, promise.startDay + 1)) - left;
          // A note that starts far to the right would run off the panel, so it ends with its bar.
          const isNearEnd = left > 60;
          return (
            <li key={promise.id} className="flex min-h-24 border-b border-hairline-soft">
              <div className="flex w-32 shrink-0 flex-col justify-center">
                <span className="text-title-sm font-semibold">{promise.poNumber}</span>
                <span className="text-body-sm text-muted tabular-nums">
                  {formatMoney(promise.totalAmount)}
                </span>
              </div>
              <div className="relative mr-4 flex-1">
                <span
                  className={cn("absolute top-6 h-6 rounded-xs", barColors[promise.kind])}
                  style={{ left: `${left}%`, width: `${width}%` }}
                  aria-hidden="true"
                />
                <ShowIf condition={promise.wantedDay !== null}>
                  <span
                    className="absolute top-7 size-4 -translate-x-1/2 rounded-full border-3 border-ink bg-canvas"
                    style={{ left: `${at(promise.wantedDay ?? 0)}%` }}
                    role="img"
                    aria-label={`Wanted on ${formatDayMonth(dateOfDay(promise.wantedDay ?? 0))}`}
                  />
                </ShowIf>
                <span
                  className="absolute top-14 rounded-xs bg-canvas pr-2 text-body-sm whitespace-nowrap text-body"
                  style={isNearEnd ? { right: `${100 - left - width}%` } : { left: `${left}%` }}
                >
                  {promise.note}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
      <div aria-hidden="true" className="relative mr-4 ml-32 h-8">
        {ticks.map((day) => (
          <span
            key={day}
            className={cn(
              "absolute top-2 -translate-x-1/2 text-caption-sm whitespace-nowrap",
              day === today ? "font-semibold text-primary-text" : "text-muted",
            )}
            style={{ left: `${at(day)}%` }}
          >
            {day === today ? "Today" : formatDayMonth(dateOfDay(day))}
          </span>
        ))}
      </div>
    </div>
  );
}

function Legend() {
  return (
    <ul
      className="hidden items-center gap-5 text-body-sm md:flex"
      aria-label="What the colors mean"
    >
      <li className="flex items-center gap-2">
        <span className="h-3 w-5 rounded-full bg-success" aria-hidden="true" />
        Arrived
      </li>
      <li className="flex items-center gap-2">
        <span className="h-3 w-5 rounded-full bg-info" aria-hidden="true" />
        Promised
      </li>
      <li className="flex items-center gap-2">
        <span className="size-3 rounded-full border-3 border-ink" aria-hidden="true" />
        We wanted it
      </li>
    </ul>
  );
}

function PromisePanel(props: {
  supplierName: string;
  legend?: React.ReactNode;
  children: React.ReactNode;
}) {
  const { supplierName, legend, children } = props;
  return (
    <Panel className="flex flex-col gap-5 p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-title-md font-semibold">Does {supplierName} keep its word?</h2>
        {legend}
      </div>
      {children}
    </Panel>
  );
}

export function SupplierPromisesSkeleton(props: { supplierName: string }) {
  const { supplierName } = props;
  return (
    <PromisePanel supplierName={supplierName}>
      <div className="flex flex-col gap-4" aria-busy="true" aria-label="Loading the orders">
        <Skeleton className="h-14 w-full" />
        <Skeleton className="h-14 w-full" />
        <Skeleton className="h-14 w-full" />
      </div>
    </PromisePanel>
  );
}
