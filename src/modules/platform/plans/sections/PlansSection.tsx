"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatMoney } from "@/lib/money";
import type { TPlatformPlan, TPlatformSettings } from "../plans.types";
import { useUpdatePlan, useUpdatePlatformSettings } from "../services/plans.service.hooks";
import { LimitsDialog, type TLimitField, type TLimitValues } from "./LimitsDialog";

type TPlansSectionProps = {
  plans: TPlatformPlan[];
  settings: TPlatformSettings;
};

type TEditing = { kind: "plan"; id: string } | { kind: "ai" } | { kind: "trial" } | null;

const planFields: TLimitField[] = [
  { name: "price", label: "Price per month (BDT)", min: 0 },
  { name: "warehouses", label: "Warehouses", min: 1 },
  { name: "users", label: "Users", min: 1 },
];

const aiFields: TLimitField[] = [
  { name: "questions", label: "Typed questions per company per day", min: 1 },
];

const trialFields: TLimitField[] = [{ name: "days", label: "Trial length in days", min: 1 }];

export function PlansSection(props: TPlansSectionProps) {
  const { plans, settings } = props;
  const [editing, setEditing] = useState<TEditing>(null);
  const updatePlan = useUpdatePlan();
  const updateSettings = useUpdatePlatformSettings();

  const editedPlan =
    editing?.kind === "plan" ? plans.find((plan) => plan.id === editing.id) : undefined;

  const done = (message: string) => {
    setEditing(null);
    toast.success(message);
  };

  const handleSavePlan = (values: TLimitValues) => {
    if (!editedPlan) return;
    updatePlan.mutate(
      {
        id: editedPlan.id,
        change: {
          monthlyPrice: `${values.price}.00`,
          maxWarehouses: values.warehouses,
          maxUsers: values.users,
        },
      },
      {
        onSuccess: () => done(`${editedPlan.name} plan saved`),
        onError: (e) => toast.error(e.message),
      },
    );
  };

  const handleSaveAi = (values: TLimitValues) =>
    updateSettings.mutate(
      { aiDailyTypedLimit: values.questions },
      { onSuccess: () => done("AI limit saved"), onError: (e) => toast.error(e.message) },
    );

  const handleSaveTrial = (values: TLimitValues) =>
    updateSettings.mutate(
      { trialDays: values.days },
      { onSuccess: () => done("Trial length saved"), onError: (e) => toast.error(e.message) },
    );

  return (
    <div className="flex flex-col gap-8">
      <ul className="grid gap-4 lg:grid-cols-2">
        {plans
          .filter((plan) => plan.isActive)
          .map((plan) => (
            <li key={plan.id}>
              <PlanCard plan={plan} onEdit={() => setEditing({ kind: "plan", id: plan.id })} />
            </li>
          ))}
      </ul>

      <Card>
        <CardHeader>
          <CardTitle className="text-display-sm">Other limits</CardTitle>
          <CardDescription>Payment runs in test mode, so no real money is charged.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col divide-y divide-hairline-soft pt-4">
          <div className="flex items-center justify-between gap-4 py-4">
            <div className="flex flex-col">
              <span className="text-title-sm">Free trial</span>
              <span className="text-body-sm text-muted">
                {settings.trialDays} days, starts when the company registers
              </span>
            </div>
            <Button variant="secondary" size="sm" onClick={() => setEditing({ kind: "trial" })}>
              Edit
            </Button>
          </div>
          <div className="flex items-center justify-between gap-4 py-4">
            <div className="flex flex-col">
              <span className="text-title-sm">AI assistant</span>
              <span className="text-body-sm text-muted">
                {settings.aiDailyTypedLimit} typed questions per company per day
              </span>
            </div>
            <Button variant="secondary" size="sm" onClick={() => setEditing({ kind: "ai" })}>
              Edit
            </Button>
          </div>
        </CardContent>
      </Card>

      <LimitsDialog
        open={editedPlan !== undefined}
        title={`Edit ${editedPlan?.name ?? ""} plan`}
        description="New limits apply to every company on this plan."
        fields={planFields}
        values={
          editedPlan
            ? {
                price: Number(editedPlan.monthlyPrice),
                warehouses: editedPlan.maxWarehouses,
                users: editedPlan.maxUsers,
              }
            : {}
        }
        isSaving={updatePlan.isPending}
        onSave={handleSavePlan}
        onClose={() => setEditing(null)}
      />
      <LimitsDialog
        open={editing?.kind === "ai"}
        title="Edit AI question limit"
        description="The free AI service allows about 50 requests a day for the whole application."
        fields={aiFields}
        values={{ questions: settings.aiDailyTypedLimit }}
        isSaving={updateSettings.isPending}
        onSave={handleSaveAi}
        onClose={() => setEditing(null)}
      />
      <LimitsDialog
        open={editing?.kind === "trial"}
        title="Edit trial length"
        description="Applies to companies that register from now on."
        fields={trialFields}
        values={{ days: settings.trialDays }}
        isSaving={updateSettings.isPending}
        onSave={handleSaveTrial}
        onClose={() => setEditing(null)}
      />
    </div>
  );
}

type TPlanCardProps = {
  plan: TPlatformPlan;
  onEdit: () => void;
};

function PlanCard(props: TPlanCardProps) {
  const { plan, onEdit } = props;
  const companies = plan.companyCount ?? 0;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-display-sm">{plan.name}</CardTitle>
        <p className="text-display-lg">
          {formatMoney(plan.monthlyPrice)}{" "}
          <span className="text-body-sm text-muted">per month</span>
        </p>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <ul className="flex flex-col gap-2 text-body-sm">
          <PlanFeature>
            {plan.maxWarehouses === 1 ? "1 warehouse" : `${plan.maxWarehouses} warehouses`}
          </PlanFeature>
          <PlanFeature>{plan.maxUsers} users</PlanFeature>
          <PlanFeature>Suppliers do not count as users</PlanFeature>
        </ul>
        <p className="text-body-sm text-muted">
          {companies} {companies === 1 ? "company uses" : "companies use"} this plan
        </p>
        <div>
          <Button variant="secondary" size="sm" onClick={onEdit}>
            Edit plan
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function PlanFeature(props: { children: React.ReactNode }) {
  const { children } = props;
  return (
    <li className="flex items-center gap-2">
      <Check className="size-4 shrink-0" aria-hidden="true" />
      {children}
    </li>
  );
}
