import { Check } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatBdt, formatCount } from "@/lib/formatNumber";
import type { TPublicPlan } from "./plans.types";

type TPlanCardsProps = {
  plans: TPublicPlan[];
  trialDays: number;
  // Where the "Start free trial" buttons lead.
  ctaHref: string;
};

export function PlanCards(props: TPlanCardsProps) {
  const { plans, trialDays, ctaHref } = props;

  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {plans.map((plan) => (
        <li key={plan.id}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-display-sm">{plan.name}</CardTitle>
              <p className="mt-2 flex items-baseline gap-1">
                <span className="text-display-lg">{formatBdt(plan.price)}</span>
                <span className="text-body-sm text-muted">a month</span>
              </p>
            </CardHeader>
            <CardContent className="flex flex-col gap-6 pt-6">
              <ul className="flex flex-col gap-3 text-body-md">
                <PlanPoint>
                  {formatCount(plan.warehouses)}{" "}
                  {plan.warehouses === 1 ? "warehouse" : "warehouses"}
                </PlanPoint>
                <PlanPoint>{formatCount(plan.users)} users</PlanPoint>
                <PlanPoint>Suppliers do not count as users</PlanPoint>
                <PlanPoint>Every feature included</PlanPoint>
                <PlanPoint>{trialDays}-day free trial</PlanPoint>
              </ul>
              <Button asChild className="w-full">
                <Link href={ctaHref}>Start free trial</Link>
              </Button>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}

function PlanPoint(props: { children: React.ReactNode }) {
  const { children } = props;
  return (
    <li className="flex items-start gap-3">
      <Check className="mt-0.5 size-5 shrink-0 text-ink" aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}
