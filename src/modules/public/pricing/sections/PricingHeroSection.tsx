import { Scene3D } from "@/modules/shared/scene3d/Scene3D";
import { Eyebrow } from "@/modules/shared/site/Eyebrow";
import { Mascot } from "@/modules/shared/site/Mascot";

type TPricingHeroSectionProps = {
  trialDays: number;
};

export function PricingHeroSection(props: TPricingHeroSectionProps) {
  const { trialDays } = props;

  return (
    <section aria-labelledby="pricing-title" className="bg-linear-to-b from-site-wash to-canvas">
      <div className="mx-auto max-w-310 px-4 pt-16 sm:px-8">
        <div className="flex items-end justify-between gap-6">
          <div className="flex max-w-3xl animate-rise flex-col gap-5">
            <Eyebrow>Pricing</Eyebrow>
            <h1 id="pricing-title" className="text-page">
              Pay per warehouse, <span className="site-underline">not per surprise.</span>
            </h1>
            <p className="max-w-xl text-lead text-muted">
              Two plans, one price per company. No setup fee and no charge per order.
            </p>
            <p className="w-fit rounded-full border border-hairline bg-canvas px-4 py-1.5 text-caption text-site-strong">
              Every plan starts with a {trialDays}-day free trial
            </p>
          </div>
          <Mascot says="Start free, grow later" className="hidden md:flex" />
        </div>
        <div className="relative">
          <Scene3D
            name="tiers"
            label="One warehouse, then more warehouses added along the same road"
            className="h-60 sm:h-85"
          />
          <span className="absolute bottom-2 left-0 rounded-full bg-canvas px-3 py-1.5 text-caption-sm font-semibold shadow-float">
            Add a warehouse when you need one
          </span>
        </div>
      </div>
    </section>
  );
}
