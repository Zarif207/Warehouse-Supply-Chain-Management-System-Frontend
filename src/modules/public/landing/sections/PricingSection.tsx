import Image from "next/image";
import { cn } from "@/lib/cn";
import { formatTaka } from "@/lib/format";
import {
  FREE_TRIAL_DAYS,
  PRICING_PLANS,
  type TPricingPlan,
} from "@/modules/public/data/pricing.data";
import { ButtonLink } from "@/modules/public/ui/ButtonLink";
import { CheckList } from "@/modules/public/ui/CheckList";
import { Highlight, SectionHeading } from "@/modules/public/ui/SectionHeading";
import { TextLink } from "@/modules/public/ui/TextLink";

const TRIAL_POINTS = ["Every feature", "Demo data or your own", "No payment needed"];

export function PricingSection() {
  return (
    <section className="bg-surface-soft py-20 lg:py-24">
      <div className="mx-auto flex max-w-page flex-col gap-10 px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Get started"
            title={
              <>
                Simple pricing. <Highlight>No surprises.</Highlight>
              </>
            }
          />
          <p className="rounded-full bg-canvas px-4.5 py-2.5 text-sm font-semibold">
            Every plan starts with a {FREE_TRIAL_DAYS}-day free trial
          </p>
        </div>
        <div className="flex flex-col overflow-clip rounded-md bg-canvas md:flex-row">
          <div className="flex items-center justify-center bg-surface-strong p-6 md:w-64 lg:w-72">
            <Image src="/images/landing/free-trial-gift.svg" alt="" width={170} height={140} />
          </div>
          <div className="flex flex-1 flex-col justify-between gap-7 p-8 lg:flex-row lg:items-center">
            <div>
              <h3 className="text-lg font-semibold">Free trial</h3>
              <p className="text-5xl font-bold">{FREE_TRIAL_DAYS} days</p>
              <p className="mt-1 text-sm text-muted">on every plan</p>
            </div>
            <CheckList items={TRIAL_POINTS} />
            <ButtonLink href="/register-company" variant="soft" className="min-h-13">
              Start free trial
            </ButtonLink>
          </div>
        </div>
        <div className="grid overflow-clip rounded-md bg-canvas shadow-float md:grid-cols-2">
          {PRICING_PLANS.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>
        <TextLink href="/pricing" className="self-center">
          Compare all features
        </TextLink>
      </div>
    </section>
  );
}

type TPlanCardProps = {
  plan: TPricingPlan;
};

function PlanCard(props: TPlanCardProps) {
  const { plan } = props;
  const { name, monthlyPrice, isPopular, features } = plan;

  return (
    <div
      className={cn(
        "relative flex flex-col items-center gap-3.5 px-8 py-12 text-center",
        isPopular && "bg-ink text-canvas",
      )}
    >
      {isPopular && (
        <p className="absolute top-0 right-7 rounded-b-sm bg-primary px-3.5 py-1.5 text-sm font-bold text-on-primary">
          Most popular
        </p>
      )}
      <h3 className="text-lg font-semibold">{name}</h3>
      <p className="text-5xl font-bold">{formatTaka(monthlyPrice)}</p>
      <p className={cn("text-sm", isPopular ? "text-on-dark" : "text-muted")}>
        per company / month
        <br />
        test mode, nothing charged
      </p>
      <ButtonLink
        href="/register-company"
        variant={isPopular ? "primary" : "soft"}
        className="my-3 min-h-13 w-full max-w-64"
      >
        Start free trial
      </ButtonLink>
      <CheckList
        items={features}
        className="self-stretch text-left"
        iconClassName={isPopular ? "text-primary-soft" : undefined}
      />
    </div>
  );
}
