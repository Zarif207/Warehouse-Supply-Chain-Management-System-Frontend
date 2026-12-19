import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatBdt } from "@/lib/formatNumber";
import type { TReportPeriod } from "../reports.types";

type TWarehouseComparisonProps = {
  warehouses: { id: string; name: string; stockValue: number; losses: number }[];
  period: TReportPeriod;
  onOpenLosses: () => void;
};

export function WarehouseComparison(props: TWarehouseComparisonProps) {
  const { warehouses, period, onOpenLosses } = props;
  const most = Math.max(1, ...warehouses.map((item) => item.stockValue));

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Warehouses compared</CardTitle>
        <CardDescription>
          Stock value in each warehouse, and what it lost in {period} days.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-5">
        <ul className="flex flex-col gap-5">
          {warehouses.map((item) => (
            <li key={item.id} className="flex flex-col gap-2">
              <p className="flex items-baseline justify-between gap-2 text-title-sm">
                <span>{item.name}</span>
                <span className="whitespace-nowrap tabular-nums">{formatBdt(item.stockValue)}</span>
              </p>
              <div className="h-2 rounded-full bg-surface-strong" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-ink"
                  style={{ width: `${(item.stockValue / most) * 100}%` }}
                />
              </div>
              <p className="text-caption-sm text-muted">Lost {formatBdt(item.losses)}</p>
            </li>
          ))}
        </ul>
        <Button
          variant="secondary"
          size="sm"
          className="mt-auto print:hidden"
          onClick={onOpenLosses}
        >
          Open loss report
        </Button>
      </CardContent>
    </Card>
  );
}
