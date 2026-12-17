type TPricingHeroSectionProps = {
  trialDays: number;
};

export function PricingHeroSection(props: TPricingHeroSectionProps) {
  const { trialDays } = props;

  return (
    <section aria-labelledby="pricing-title" className="bg-ink text-canvas">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-16 sm:px-6 lg:py-24">
        <p className="text-caption text-primary-disabled">Pricing</p>
        <h1 id="pricing-title" className="max-w-3xl text-display-xl sm:text-5xl lg:text-6xl">
          Pay per warehouse, <span className="text-primary-disabled">not per surprise.</span>
        </h1>
        <p className="max-w-xl text-body-md text-border-strong">
          Two plans, one price per company. No setup fee and no charge per order.
        </p>
        <p className="w-fit rounded-full border border-canvas/20 px-4 py-1.5 text-caption text-primary-disabled">
          Every plan starts with a {trialDays}-day free trial
        </p>
      </div>
    </section>
  );
}
