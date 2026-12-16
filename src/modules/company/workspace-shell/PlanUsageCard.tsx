import type { TPlanUsage } from "./workspace-session";

type TPlanUsageCardProps = {
  usage: TPlanUsage;
};

export function PlanUsageCard(props: TPlanUsageCardProps) {
  const { usage } = props;
  const share = Math.round((usage.warehousesUsed / usage.warehousesLimit) * 100);

  return (
    <div className="flex flex-col gap-2 rounded-md bg-surface-soft p-4">
      <p className="text-title-sm">{usage.planName} plan</p>
      <p className="text-caption-sm text-muted">
        {usage.warehousesUsed} of {usage.warehousesLimit} warehouses · {usage.usersUsed} of{" "}
        {usage.usersLimit} users
      </p>
      <div
        role="progressbar"
        aria-label="Warehouses used"
        aria-valuenow={usage.warehousesUsed}
        aria-valuemin={0}
        aria-valuemax={usage.warehousesLimit}
        className="h-1.5 rounded-full bg-hairline"
      >
        <div className="h-full rounded-full bg-primary" style={{ width: `${share}%` }} />
      </div>
    </div>
  );
}
