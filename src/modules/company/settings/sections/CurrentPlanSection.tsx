import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatBdt } from "@/lib/formatNumber";
import type { TPublicPlan } from "@/modules/shared/plans/plans.types";
import type { TSubscription } from "../settings.types";
import { describeEnd } from "../subscription/subscription-status";

type TCurrentPlanSectionProps = {
  subscription: TSubscription;
  plan?: TPublicPlan;
  subscriptionHref: string;
};

export function CurrentPlanSection(props: TCurrentPlanSectionProps) {
  const { subscription, plan, subscriptionHref } = props;

  return (
    <section aria-labelledby="plan-heading">
      <Card className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h3 id="plan-heading" className="text-caption text-muted">
            Current plan
          </h3>
          <p className="text-display-sm">
            {plan ? `${plan.name} · ${formatBdt(plan.price)} a month` : "Free trial"}
          </p>
          <p className="text-body-sm text-muted">{describeEnd(subscription)}</p>
        </div>
        <Button asChild size="sm">
          <Link href={subscriptionHref}>{plan ? "Change plan" : "Choose a plan"}</Link>
        </Button>
      </Card>
    </section>
  );
}
