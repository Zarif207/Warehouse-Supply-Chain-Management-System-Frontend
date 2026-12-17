"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { TPlan, TPlanId } from "../plans.types";
import { LimitsDialog, type TLimitField, type TLimitValues } from "./LimitsDialog";

type TPlansSectionProps = {
  initialPlans: TPlan[];
  initialAiQuestionsPerDay: number;
  trialDays: number;
  companiesPerPlan: Record<TPlanId, number>;
};

type TEditing = { kind: "plan"; id: TPlanId } | { kind: "ai" } | null;

const planFields: TLimitField[] = [
  { name: "price", label: "Price per month (BDT)", min: 0 },
  { name: "warehouses", label: "Warehouses", min: 1 },
  { name: "users", label: "Users", min: 1 },
];

const aiFields: TLimitField[] = [
  { name: "questions", label: "Typed questions per company per day", min: 1 },
];

export function PlansSection(props: TPlansSectionProps) {
  const { initialPlans, initialAiQuestionsPerDay, trialDays, companiesPerPlan } = props;
  const [plans, setPlans] = useState(initialPlans);
  const [aiQuestions, setAiQuestions] = useState(initialAiQuestionsPerDay);
  const [editing, setEditing] = useState<TEditing>(null);

  const editedPlan =
    editing?.kind === "plan" ? plans.find((plan) => plan.id === editing.id) : undefined;

  const handleSave = (values: TLimitValues) => {
    if (editing?.kind === "plan") {
      setPlans((current) =>
        current.map((plan) => (plan.id === editing.id ? { ...plan, ...values } : plan)),
      );
    }
    if (editing?.kind === "ai") {
      setAiQuestions(values.questions);
    }
    setEditing(null);
  };

  return (
    <div className="flex flex-col gap-8">
      <ul className="grid gap-4 lg:grid-cols-2">
        {plans.map((plan) => (
          <li key={plan.id}>
            <PlanCard
              plan={plan}
              companies={companiesPerPlan[plan.id]}
              onEdit={() => setEditing({ kind: "plan", id: plan.id })}
            />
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
                {trialDays} days, starts when the company registers
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between gap-4 py-4">
            <div className="flex flex-col">
              <span className="text-title-sm">AI assistant</span>
              <span className="text-body-sm text-muted">
                {aiQuestions} typed questions per company per day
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
                price: editedPlan.price,
                warehouses: editedPlan.warehouses,
                users: editedPlan.users,
              }
            : {}
        }
        onSave={handleSave}
        onClose={() => setEditing(null)}
      />
      <LimitsDialog
        open={editing?.kind === "ai"}
        title="Edit AI question limit"
        description="The free AI service allows about 50 requests a day for the whole application."
        fields={aiFields}
        values={{ questions: aiQuestions }}
        onSave={handleSave}
        onClose={() => setEditing(null)}
      />
    </div>
  );
}

type TPlanCardProps = {
  plan: TPlan;
  companies: number;
  onEdit: () => void;
};

function PlanCard(props: TPlanCardProps) {
  const { plan, companies, onEdit } = props;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-display-sm">{plan.name}</CardTitle>
        <p className="text-display-lg">
          BDT {plan.price.toLocaleString("en-US")}{" "}
          <span className="text-body-sm text-muted">per month</span>
        </p>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <ul className="flex flex-col gap-2 text-body-sm">
          <PlanFeature>
            {plan.warehouses === 1 ? "1 warehouse" : `${plan.warehouses} warehouses`}
          </PlanFeature>
          <PlanFeature>{plan.users} users</PlanFeature>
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
