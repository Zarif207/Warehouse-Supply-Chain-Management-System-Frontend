"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { TPlanUsage } from "@/modules/company/workspace-shell/workspace-session";
import { PlanCards } from "@/modules/shared/plans/PlanCards";
import type { TPublicPlan } from "@/modules/shared/plans/plans.types";
import type { TSubscription } from "../../settings.types";
import { getPlanBlocker } from "../subscription-status";
import { ChangePlanDialog } from "./ChangePlanDialog";
import { PlanStatusCard } from "./PlanStatusCard";

type TSubscriptionSectionProps = {
  initialSubscription: TSubscription;
  plans: TPublicPlan[];
  usage: TPlanUsage;
};

export function SubscriptionSection(props: TSubscriptionSectionProps) {
  const { initialSubscription, plans, usage } = props;
  const [subscription, setSubscription] = useState(initialSubscription);
  const [choosing, setChoosing] = useState<TPublicPlan | null>(null);

  const current = plans.find((plan) => plan.id === subscription.planId);

  const handleConfirm = (plan: TPublicPlan) => {
    // The backend sets the new renewal date when the test payment is confirmed.
    setSubscription((previous) => ({ ...previous, status: "active", planId: plan.id }));
    setChoosing(null);
    toast.success(`${plan.name} plan is active`, {
      description: "Test mode: no real money was charged.",
    });
  };

  const renderAction = (plan: TPublicPlan) => {
    const isCurrent = plan.id === subscription.planId && subscription.status === "active";
    const blocker = isCurrent ? "" : getPlanBlocker(plan, usage);
    const noteId = `plan-note-${plan.id}`;
    return (
      <div className="flex flex-col gap-2">
        <Button
          variant={plan.popular && !isCurrent ? "primary" : "secondary"}
          className="w-full"
          disabled={isCurrent || blocker !== ""}
          aria-describedby={blocker ? noteId : undefined}
          onClick={() => setChoosing(plan)}
        >
          {isCurrent ? "Your current plan" : `Choose ${plan.name}`}
        </Button>
        {blocker && (
          <p id={noteId} className="text-body-sm text-muted">
            {blocker}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-8">
      <PlanStatusCard subscription={subscription} plan={current} usage={usage} />
      <section aria-labelledby="plans-heading" className="flex flex-col gap-5">
        <h2 id="plans-heading" className="text-title-md">
          Plans
        </h2>
        <PlanCards plans={plans} renderAction={renderAction} />
      </section>
      <ChangePlanDialog
        plan={choosing}
        onConfirm={handleConfirm}
        onClose={() => setChoosing(null)}
      />
    </div>
  );
}
