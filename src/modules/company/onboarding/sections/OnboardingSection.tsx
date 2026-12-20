"use client";

import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/Logo";
import { Link } from "@/components/navigation/Link";
import { Card, CardContent } from "@/components/ui/card";
import { emptyWarehouse, getFilledInvites, onboardingSteps } from "../onboarding-form";
import type {
  TCompanyDraft,
  TInviteDraft,
  TStepId,
  TStepResult,
  TWarehouseDraft,
} from "../onboarding.types";
import { CompanyStep } from "./CompanyStep";
import { InviteStep } from "./InviteStep";
import { OpeningStep } from "./OpeningStep";
import { StepList } from "./StepList";
import { WarehouseStep } from "./WarehouseStep";

type TOnboardingSectionProps = {
  companyName: string;
  base: string;
};

// Layout follows docs/design Onboarding. What the owner typed stays here when they go back.
export function OnboardingSection(props: TOnboardingSectionProps) {
  const { companyName, base } = props;
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<Partial<Record<TStepId, TStepResult>>>({});
  const [company, setCompany] = useState<TCompanyDraft>({ name: companyName, wantsDemoData: "" });
  const [warehouse, setWarehouse] = useState<TWarehouseDraft>(emptyWarehouse);
  const [invites, setInvites] = useState<TInviteDraft[]>([{ key: 1, email: "", role: "manager" }]);
  const cardRef = useRef<HTMLDivElement>(null);
  const focusedIndex = useRef(0);
  const step = onboardingSteps[index];

  // A new step replaces the card, so move the focus there for keyboard and screen reader users.
  useEffect(() => {
    if (focusedIndex.current === index) return;
    focusedIndex.current = index;
    cardRef.current?.focus();
  }, [index]);

  const finish = (result: TStepResult) => {
    setResults((current) => ({ ...current, [step.id]: result }));
    setIndex((current) => current + 1);
  };
  const goBack = () => setIndex((current) => current - 1);

  const summaries: Partial<Record<TStepId, string>> = {
    company: `${company.name} · 30-day trial started · demo data: ${company.wantsDemoData}`,
    warehouse: `${warehouse.name} · ${warehouse.code}`,
    team: `${getFilledInvites(invites).length} invited`,
  };

  return (
    <>
      <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-hairline bg-canvas px-4 sm:px-8">
        <Logo />
        <p className="text-body-sm text-muted">
          <span className="hidden sm:inline">Need help? </span>
          <Link
            href={`${base}/help?from=/onboarding`}
            prefetch={false}
            className="text-ink underline"
          >
            Talk to us
          </Link>
        </p>
      </header>

      <main className="mx-auto grid w-full max-w-5xl items-start gap-6 p-4 sm:p-8 lg:grid-cols-[1fr_2fr]">
        <StepList currentIndex={index} results={results} summaries={summaries} />
        <Card
          ref={cardRef}
          tabIndex={-1}
          aria-label={step.title}
          role="group"
          className="outline-none"
        >
          <CardContent className="flex flex-col gap-6 sm:p-8">
            <p className="text-caption text-muted">
              Step {index + 1} of {onboardingSteps.length}
            </p>
            {step.id === "company" && (
              <CompanyStep draft={company} onChange={setCompany} onNext={() => finish("saved")} />
            )}
            {step.id === "warehouse" && (
              <WarehouseStep
                draft={warehouse}
                onChange={setWarehouse}
                onBack={goBack}
                onSkip={() => finish("skipped")}
                onNext={() => finish("saved")}
              />
            )}
            {step.id === "team" && (
              <InviteStep
                invites={invites}
                onChange={setInvites}
                onBack={goBack}
                onSkip={() => finish("skipped")}
                onNext={() => finish("saved")}
              />
            )}
            {step.id === "opening" && (
              <OpeningStep
                base={base}
                hasWarehouse={results.warehouse === "saved"}
                onBack={goBack}
              />
            )}
          </CardContent>
        </Card>
      </main>
    </>
  );
}
