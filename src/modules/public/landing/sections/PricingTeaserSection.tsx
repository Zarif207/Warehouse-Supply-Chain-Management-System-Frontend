import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { PlanCards } from "@/modules/shared/plans/PlanCards";
import { demoPublicPlans, trialDays } from "@/modules/shared/plans/plans.demo";

export function PricingTeaserSection() {
  return (
    <section aria-labelledby="pricing-heading" className="border-t border-hairline bg-surface-soft">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 id="pricing-heading" className="text-display-lg">
            Simple pricing
          </h2>
          <p className="text-body-md text-muted">
            Two plans. Both include every feature. You choose by how many warehouses and users you
            need.
          </p>
        </div>
        <div className="mt-12">
          <PlanCards plans={demoPublicPlans} trialDays={trialDays} ctaHref="/register-company" />
        </div>
        <div className="mt-8">
          <Button asChild variant="secondary">
            <Link href="/pricing">See pricing details</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
