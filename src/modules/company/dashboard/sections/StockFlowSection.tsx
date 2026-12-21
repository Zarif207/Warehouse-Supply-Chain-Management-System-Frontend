import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { TStockFlowDay } from "../dashboard.types";

type TStockFlowSectionProps = {
  days: TStockFlowDay[];
};

export function StockFlowSection(props: TStockFlowSectionProps) {
  const { days } = props;
  // A quiet week has no pieces at all, so the peak never drops below 1.
  const peak = Math.max(1, ...days.flatMap((day) => [day.received, day.shipped]));
  const labelled = [days[0], days[Math.floor(days.length / 2)], days[days.length - 1]];

  return (
    <Card>
      <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle>Stock in vs out, last {days.length} days</CardTitle>
        <ul className="flex items-center gap-4 text-caption-sm text-muted">
          <li className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-ink" aria-hidden="true" />
            Received
          </li>
          <li className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-primary" aria-hidden="true" />
            Shipped
          </li>
        </ul>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 pt-6">
        <div
          role="img"
          aria-label={`Units received and shipped each day, from ${days[0].label} to ${days[days.length - 1].label}`}
          className="flex h-44 items-end gap-1.5"
        >
          {days.map((day) => (
            <div key={day.label} className="flex h-full flex-1 items-end justify-center gap-0.5">
              <div
                className="w-full max-w-3 rounded-xs bg-ink"
                style={{ height: `${(day.received / peak) * 100}%` }}
              />
              <div
                className="w-full max-w-3 rounded-xs bg-primary"
                style={{ height: `${(day.shipped / peak) * 100}%` }}
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between text-caption-sm text-muted" aria-hidden="true">
          {labelled.map((day) => (
            <span key={day.label}>{day.label}</span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
