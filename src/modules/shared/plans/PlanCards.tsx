import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "@/components/navigation/Link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { formatBdt } from "@/lib/formatNumber";
import type { TPublicPlan } from "./plans.types";

type TPlanCardsProps = {
  plans: TPublicPlan[];
} & (
  | {
      // Public pages: where the "Start free trial" buttons lead.
      ctaHref: string;
      renderAction?: never;
    }
  | {
      // The owner's settings: the button that chooses this plan.
      renderAction: (plan: TPublicPlan) => ReactNode;
      ctaHref?: never;
    }
);

export function PlanCards(props: TPlanCardsProps) {
  const { plans, ctaHref, renderAction } = props;

  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {plans.map((plan) => (
        <li
          key={plan.id}
          className={cn(
            "relative flex flex-col gap-5 rounded-md bg-canvas p-6 sm:p-8",
            plan.popular ? "border-2 border-primary" : "border border-hairline",
          )}
        >
          {plan.popular && (
            <Badge variant="primary" className="absolute -top-3 left-6">
              Most teams pick this
            </Badge>
          )}
          <div className="flex flex-col gap-2">
            <h3 className="text-display-sm">{plan.name}</h3>
            <p className="text-body-sm text-muted">{plan.blurb}</p>
          </div>
          <p className="flex items-baseline gap-1">
            <span className="text-display-xl">{formatBdt(plan.price)}</span>
            <span className="text-body-sm text-muted">a month, per company</span>
          </p>
          {renderAction ? (
            renderAction(plan)
          ) : (
            <Button asChild variant={plan.popular ? "primary" : "secondary"} className="w-full">
              <Link href={ctaHref}>Start free trial</Link>
            </Button>
          )}
          <ul className="flex flex-col gap-3 text-body-md">
            {plan.highlights.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
