import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import type { TPlanUsage } from "@/modules/company/workspace-shell/plan-usage";
import type { TSubscription } from "../../settings.types";
import { describeEnd, isRestricted, subscriptionLabels } from "../subscription-status";

type TPlanStatusCardProps = {
  subscription: TSubscription;
  // Null for a trial with no plan chosen.
  usage: TPlanUsage | null;
};

export function PlanStatusCard(props: TPlanStatusCardProps) {
  const { subscription, usage } = props;
  const { plan, status } = subscription;
  const isRestrictedNow = isRestricted(status);

  return (
    <Card className="flex flex-col gap-6 p-6">
      <div className="overflow-hidden rounded-md bg-primary text-on-primary">
        <div className="flex flex-wrap items-start justify-between gap-3 p-5">
          <div className="flex flex-col gap-1">
            <h2 className="text-caption">Current plan</h2>
            <p className="text-display-sm">
              {plan ? `${plan.name} · ${formatMoney(plan.monthlyPrice)} a month` : "Free trial"}
            </p>
            <p className="text-body-sm">{describeEnd(subscription)}</p>
          </div>
          <Badge variant={isRestrictedNow || status === "PAST_DUE" ? "error" : "neutral"}>
            {subscriptionLabels[status]}
          </Badge>
        </div>
        <div className="road h-4" />
      </div>
      {status === "TRIAL" && subscription.trialEndsAt && (
        <TrialCalendar end={subscription.trialEndsAt} />
      )}

      {isRestrictedNow && (
        <p role="status" className="rounded-sm bg-error-soft p-4 text-body-sm text-error-strong">
          You cannot create purchase orders or receive goods until you choose a plan. You can still
          see all records, finish open sales orders and record payments from shops.
        </p>
      )}
      {status === "PAST_DUE" && (
        <p role="status" className="rounded-sm bg-error-soft p-4 text-body-sm text-error-strong">
          The last payment did not go through. Choose the plan again to pay before the plan ends.
        </p>
      )}

      {plan && usage && (
        <div className="grid gap-6 sm:grid-cols-2">
          <UsageBar label="Warehouses" used={usage.warehousesUsed} limit={usage.warehousesLimit} />
          <UsageBar
            label="Users"
            used={usage.usersUsed}
            limit={usage.usersLimit}
            hint="Suppliers don't count."
          />
        </div>
      )}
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
  const share = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 100;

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
          className={cn("h-full rounded-full", isFull ? "bg-primary" : "bg-success")}
          style={{ width: `${share}%` }}
        />
      </div>
      <p className="text-caption-sm text-muted">
        {isFull ? "You reached the limit of this plan." : `${limit - used} left.`} {hint}
      </p>
    </div>
  );
}

function TrialCalendar({ end }: { end: string }) {
  const last = new Date(end);
  const today = new Date().toISOString().slice(0, 10);
  if (Number.isNaN(last.getTime())) return null;
  const days = Array.from({ length: 30 }, (_, index) => {
    const day = new Date(last);
    day.setUTCDate(day.getUTCDate() - (29 - index));
    return day.toISOString().slice(0, 10);
  });
  return (
    <section className="space-y-3">
      <h3 className="text-title-md">Trial calendar</h3>
      <p className="text-body-sm text-muted">30 days ending on {formatDate(end.slice(0, 10))}</p>
      <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
        {days.map((day) => (
          <div
            key={day}
            aria-label={formatDate(day)}
            className={cn(
              "flex aspect-square flex-col items-center justify-center rounded-md text-body-sm",
              day === today
                ? "bg-primary text-on-primary"
                : day < today
                  ? "bg-success-soft text-success"
                  : "bg-surface-soft text-muted",
            )}
          >
            <strong>{Number(day.slice(-2))}</strong>
            <span className="text-micro">
              {day === today ? "Today" : day === days.at(-1) ? "Ends" : day.slice(5, 7)}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
