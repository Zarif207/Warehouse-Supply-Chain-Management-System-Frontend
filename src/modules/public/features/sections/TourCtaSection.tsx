import { Mascot } from "@/modules/shared/site/Mascot";
import { SiteButton } from "@/modules/shared/site/SiteButton";

export function TourCtaSection() {
  return (
    <section aria-labelledby="tour-cta-heading" className="py-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 text-center">
        <Mascot says="Your stock next!" />
        <h2 id="tour-cta-heading" className="text-section">
          Seen enough of the tour? Try it on your <span className="site-underline">own stock.</span>
        </h2>
        <div className="flex flex-col gap-3 sm:flex-row">
          <SiteButton href="/register-company">Start free trial</SiteButton>
          <SiteButton href="/pricing" tone="white">
            See pricing
          </SiteButton>
        </div>
      </div>
    </section>
  );
}
