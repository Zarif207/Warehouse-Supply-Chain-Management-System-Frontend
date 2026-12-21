import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { THealthCheck } from "./system-health.types";

type TSystemHealthCardProps = {
  // Undefined while the checks load.
  checks?: THealthCheck[];
};

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Dhaka",
});

export function SystemHealthCard(props: TSystemHealthCardProps) {
  const { checks } = props;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-display-sm">System health</CardTitle>
        <CardDescription>The services StockFlow depends on.</CardDescription>
      </CardHeader>
      <CardContent className="pt-4">
        {checks ? (
          <ul className="flex flex-col divide-y divide-hairline-soft">
            {checks.map((check) => (
              <li key={check.id} className="flex items-center justify-between gap-4 py-4">
                <div className="flex flex-col">
                  <span className="text-title-sm">{check.name}</span>
                  <span className="text-body-sm text-muted">
                    Checked at {timeFormat.format(new Date(check.checkedAt))}
                  </span>
                </div>
                <Badge variant={check.status === "OPERATIONAL" ? "neutral" : "error"}>
                  {check.status === "OPERATIONAL" ? "Operational" : "Degraded"}
                </Badge>
              </li>
            ))}
          </ul>
        ) : (
          <Skeleton className="h-40 w-full" />
        )}
      </CardContent>
    </Card>
  );
}
