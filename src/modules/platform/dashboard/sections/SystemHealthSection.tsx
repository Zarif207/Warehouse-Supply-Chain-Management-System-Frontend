import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { THealthCheck } from "../platform-dashboard.types";

type TSystemHealthSectionProps = {
  checks: THealthCheck[];
};

export function SystemHealthSection(props: TSystemHealthSectionProps) {
  const { checks } = props;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-display-sm">System health</CardTitle>
        <CardDescription>The services StockFlow depends on.</CardDescription>
      </CardHeader>
      <CardContent className="pt-4">
        <ul className="flex flex-col divide-y divide-hairline-soft">
          {checks.map((check) => (
            <li key={check.id} className="flex items-center justify-between gap-4 py-4">
              <div className="flex flex-col">
                <span className="text-title-sm">{check.name}</span>
                <span className="text-body-sm text-muted">{check.detail}</span>
              </div>
              <Badge variant={check.status === "operational" ? "neutral" : "error"}>
                {check.status === "operational" ? "Operational" : "Degraded"}
              </Badge>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
