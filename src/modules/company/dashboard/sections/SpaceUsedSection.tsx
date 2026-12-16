import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import type { TSpaceRow } from "../dashboard.types";

type TSpaceUsedSectionProps = {
  rows: TSpaceRow[];
};

export function SpaceUsedSection(props: TSpaceUsedSectionProps) {
  const { rows } = props;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Warehouse space used</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-5 pt-6">
        {rows.map((row) => (
          <div key={row.id} className="flex flex-col gap-2">
            <p className="flex items-baseline justify-between gap-2">
              <span className="text-title-sm">{row.name}</span>
              <span className="text-title-sm">{row.value}</span>
            </p>
            <div
              role="progressbar"
              aria-label={row.name}
              aria-valuenow={row.share}
              aria-valuemin={0}
              aria-valuemax={100}
              className="h-2 rounded-full bg-surface-strong"
            >
              <div
                className={cn(
                  "h-full rounded-full",
                  row.tone === "attention" ? "bg-primary" : "bg-ink",
                )}
                style={{ width: `${row.share}%` }}
              />
            </div>
            <p className="text-caption-sm text-muted">{row.detail}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
