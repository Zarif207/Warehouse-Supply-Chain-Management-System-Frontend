import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import { formatBdt } from "@/lib/formatNumber";
import type { TPlanUsage } from "@/modules/company/workspace-shell/workspace-session";
import type { TPublicPlan } from "@/modules/shared/plans/plans.types";
import type { TSubscription } from "../../settings.types";
import { describeEnd, subscriptionLabels } from "../subscription-status";

type TPlanStatusCardProps = {
  subscription: TSubscription;
  plan?: TPublicPlan;
  usage: TPlanUsage;
};

export function PlanStatusCard(props: TPlanStatusCardProps) {
  const { subscription, plan, usage } = props;
  const isEnded = subscription.status === "ended";

  return (
    <Card className="flex flex-col gap-6 p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-caption text-muted">Current plan</h2>
          <p className="text-display-sm">
            {plan ? `${plan.name} · ${formatBdt(plan.price)} a month` : "Free trial"}
          </p>
          <p className="text-body-sm text-muted">{describeEnd(subscription)}</p>
        </div>
        <Badge variant={isEnded ? "error" : "neutral"}>
          {subscriptionLabels[subscription.status]}
        </Badge>
      </div>

      {isEnded && (
        <p role="status" className="rounded-sm bg-error-soft p-4 text-body-sm text-error-strong">
          You cannot create purchase orders or receive goods until you choose a plan. You can still
          see all records, finish open sales orders and record payments from shops.
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <UsageBar
          label="Warehouses"
          used={usage.warehousesUsed}
          limit={plan?.warehouses ?? usage.warehousesLimit}
        />
        <UsageBar
          label="Users"
          used={usage.usersUsed}
          limit={plan?.users ?? usage.usersLimit}
          hint="Suppliers don't count."
        />
      </div>
    </Card>
  );
}

type TUsageBarProps = {
  label: string;
  used: number;
  limit: number;
  hint?: string;
};

function UsageBar(props: TUsageBarProps) {
  const { label, used, limit, hint } = props;
  const isFull = used >= limit;
  const share = Math.min(100, Math.round((used / limit) * 100));

  return (
    <div className="flex flex-col gap-2">
      <p className="flex items-baseline justify-between gap-2 text-title-sm">
        <span>{label}</span>
        <span className="tabular-nums">
          {used} of {limit}
        </span>
      </p>
      <div
        role="progressbar"
        aria-label={`${label} used`}
        aria-valuenow={used}
        aria-valuemin={0}
        aria-valuemax={limit}
        className="h-2 rounded-full bg-surface-strong"
      >
        <div
          className={cn("h-full rounded-full", isFull ? "bg-primary" : "bg-ink")}
          style={{ width: `${share}%` }}
        />
      </div>
      <p className="text-caption-sm text-muted">
        {isFull ? "You reached the limit of this plan." : `${limit - used} left.`} {hint}
      </p>
    </div>
  );
}
