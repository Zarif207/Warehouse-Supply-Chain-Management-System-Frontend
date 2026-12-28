import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { compareMoney, formatMoney } from "@/lib/money";

type TWarehouseComparisonProps = {
  warehouses: { id: string; name: string; stockValue: string; losses: string }[];
  onOpenLosses: () => void;
};

export function WarehouseComparison(props: TWarehouseComparisonProps) {
  const { warehouses, onOpenLosses } = props;
  const most = warehouses.reduce(
    (peak, item) => (compareMoney(item.stockValue, peak) > 0 ? item.stockValue : peak),
    "1",
  );

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Warehouses compared</CardTitle>
        <CardDescription>Stock value in each warehouse, and what it has lost.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-5">
        <ul className="flex flex-col gap-5">
          {warehouses.map((item) => (
            <li key={item.id} className="flex flex-col gap-2">
              <p className="flex items-baseline justify-between gap-2 text-title-sm">
                <span>{item.name}</span>
                <span className="whitespace-nowrap tabular-nums">
                  {formatMoney(item.stockValue)}
                </span>
              </p>
              <div className="h-2 rounded-full bg-surface-strong" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${(Number(item.stockValue) / Number(most)) * 100}%` }}
                />
              </div>
              <p className="text-caption-sm text-muted">Lost {formatMoney(item.losses)}</p>
            </li>
          ))}
        </ul>
        <BaseButton
          variant="secondary"
          size="sm"
          className="mt-auto print:hidden"
          onClick={onOpenLosses}
        >
          Open loss report
        </BaseButton>
      </CardContent>
    </Card>
  );
}
