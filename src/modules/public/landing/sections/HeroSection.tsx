import { Scene3D } from "@/modules/shared/scene3d/Scene3D";
import { SiteButton } from "@/modules/shared/site/SiteButton";

type THeroSectionProps = {
  trialDays: number;
};

const proofs = [
  { title: "3 numbers", text: "on hand, reserved, available" },
  { title: "Expiry first", text: "soonest batch always ships" },
  { title: "Every change", text: "logged, approved, locked" },
];

const chips = [
  { text: "Dock 1 · PO-1042 unloading", place: "top-6 left-2" },
  { text: "SF-07 · putting away to B-07-1", place: "top-24 right-2" },
  { text: "Dock 2 · van loading parcels", place: "bottom-6 left-8" },
];

export function HeroSection(props: THeroSectionProps) {
  const { trialDays } = props;

  return (
    <section aria-labelledby="hero-heading" className="site-dots bg-ink text-canvas">
      <div className="mx-auto grid max-w-310 items-center gap-10 px-4 py-14 sm:px-8 lg:grid-cols-2 lg:py-20">
        <div className="flex animate-rise flex-col gap-6">
          <p className="flex w-fit items-center gap-2 rounded-full border border-canvas/20 bg-canvas/10 px-4 py-1.5 text-caption text-site-tint">
            <span className="size-2 rounded-full bg-site" aria-hidden="true" />
            Warehouse and supply chain, live
          </p>
          <h1 id="hero-heading" className="text-hero">
            From supplier to doorstep,{" "}
            <span className="text-site-tint">
              every case <span className="site-underline">in sight.</span>
            </span>
          </h1>
          <p className="max-w-xl text-lead text-border-strong">
            Purchase orders, receiving, shelves, picking, transfers and delivery in one system. The
            batch that expires first ships first, and the reorder planner warns you before shelves
            go empty.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <SiteButton href="/register-company">Start free trial</SiteButton>
            <SiteButton href="/login" tone="white">
              Explore the live demo
            </SiteButton>
          </div>
          <p className="text-title-md font-bold text-site">{trialDays}-day free trial</p>
          <ul className="grid gap-4 border-t border-canvas/15 pt-6 sm:grid-cols-3">
            {proofs.map((proof) => (
              <li key={proof.title} className="flex flex-col gap-1">
                <span className="text-title-md">{proof.title}</span>
                <span className="text-body-sm text-border-strong">{proof.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <Scene3D
            name="hero"
            label="A warehouse with racks, a conveyor and two vehicles at the docks"
            className="h-90 sm:h-150"
          />
          <ul>
            {chips.map((chip) => (
              <li
                key={chip.text}
                className={`absolute hidden animate-float items-center gap-2 rounded-full bg-canvas px-3 py-2 text-caption-sm font-semibold text-ink shadow-float sm:flex ${chip.place}`}
              >
                <span className="size-2 rounded-full bg-site" aria-hidden="true" />
                {chip.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
