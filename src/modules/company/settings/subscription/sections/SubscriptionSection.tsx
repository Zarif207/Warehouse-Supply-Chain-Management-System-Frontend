"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatMoney } from "@/lib/money";
import { toPlanUsage } from "@/modules/company/workspace-shell/plan-usage";
import type { TPlan, TSubscription } from "../../settings.types";
import { useChangePlan } from "../services/subscription.service.hooks";
import { describeLimits, getPlanBlocker } from "../subscription-status";
import { ChangePlanDialog } from "./ChangePlanDialog";
import { PlanStatusCard } from "./PlanStatusCard";

type TSubscriptionSectionProps = {
  subscription: TSubscription;
  plans: TPlan[];
};

export function SubscriptionSection(props: TSubscriptionSectionProps) {
  const { subscription, plans } = props;
  const [choosing, setChoosing] = useState<TPlan | null>(null);
  const change = useChangePlan();
  const { usage } = subscription;

  const handleConfirm = (plan: TPlan) => {
    // The backend sets the new renewal date when the test payment is confirmed.
    change.mutate(plan.id, {
      onSuccess: () => {
        setChoosing(null);
        toast.success(`${plan.name} plan is active`, {
          description: "Test mode: no real money was charged.",
        });
      },
      onError: (error) => {
        setChoosing(null);
        toast.error(error.message);
      },
    });
  };

  return (
    <div className="flex flex-col gap-8">
      <PlanStatusCard subscription={subscription} usage={toPlanUsage(subscription)} />
      <section aria-labelledby="plans-heading" className="flex flex-col gap-5">
        <h2 id="plans-heading" className="text-title-md">
          Plans
        </h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {plans
            .filter((plan) => plan.isActive)
            .map((plan) => {
              // After the period ends, the same plan can be chosen again to pay.
              const isCurrent =
                plan.id === subscription.plan?.id && subscription.status === "ACTIVE";
              const blocker = isCurrent ? "" : getPlanBlocker(plan, usage);
              const noteId = `plan-note-${plan.id}`;
              return (
                <li key={plan.id}>
                  <Card className="flex h-full flex-col gap-4 p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-title-md">{plan.name}</h3>
                      {isCurrent && <Badge variant="neutral">Current</Badge>}
                    </div>
                    <p className="text-display-sm">
                      {formatMoney(plan.monthlyPrice)}
                      <span className="text-body-sm text-muted"> a month</span>
                    </p>
                    <p className="text-body-sm text-muted">{describeLimits(plan)}</p>
                    <div className="mt-auto flex flex-col gap-2">
                      <Button
                        variant={isCurrent ? "secondary" : "primary"}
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
                  </Card>
                </li>
              );
            })}
        </ul>
      </section>
      <ChangePlanDialog
        plan={choosing}
        isSaving={change.isPending}
        onConfirm={handleConfirm}
        onClose={() => setChoosing(null)}
      />
    </div>
  );
}
