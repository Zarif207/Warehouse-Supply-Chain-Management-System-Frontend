import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { RackView } from "./RackView";

type THeroSectionProps = {
  trialDays: number;
};

const proofs = [
  { title: "3 numbers", text: "on hand, reserved, available" },
  { title: "Expiry first", text: "soonest batch always ships" },
  { title: "Every change", text: "logged, approved, locked" },
];

const dockStatus = [
  "Dock 1 · PO-1042 unloading",
  "SF-07 · putting away to B-07-1",
  "Dock 2 · van loading parcels",
];

export function HeroSection(props: THeroSectionProps) {
  const { trialDays } = props;

  return (
    <section aria-labelledby="hero-heading" className="bg-ink text-canvas">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="flex flex-col gap-6">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-canvas/20 bg-canvas/10 px-4 py-1.5 text-caption text-primary-disabled">
            <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
            Warehouse and supply chain, live
          </p>
          <h1 id="hero-heading" className="text-display-xl sm:text-5xl lg:text-6xl">
            From supplier to doorstep,{" "}
            <span className="text-primary-disabled">every case in sight.</span>
          </h1>
          <p className="max-w-xl text-body-md text-border-strong">
            Purchase orders, receiving, shelves, picking, transfers and delivery in one system. The
            batch that expires first ships first, and the reorder planner warns you before shelves
            go empty.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/register-company">Start free trial</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/login">Explore the live demo</Link>
            </Button>
          </div>
          <p className="text-body-sm text-border-strong">
            {trialDays}-day free trial, no payment needed
          </p>
          <ul className="grid gap-4 border-t border-canvas/15 pt-6 sm:grid-cols-3">
            {proofs.map((proof) => (
              <li key={proof.title} className="flex flex-col gap-1">
                <span className="text-title-md">{proof.title}</span>
                <span className="text-body-sm text-border-strong">{proof.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <RackView />
          <ul className="flex flex-wrap gap-2">
            {dockStatus.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 rounded-full border border-canvas/20 px-3 py-1.5 text-caption-sm text-hairline"
              >
                <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
