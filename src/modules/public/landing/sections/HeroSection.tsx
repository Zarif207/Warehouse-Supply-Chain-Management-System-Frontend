import Image from "next/image";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/modules/public/ui/ButtonLink";

const FACTS = [
  { title: "3 numbers", text: "on hand, reserved, available" },
  { title: "Expiry first", text: "soonest batch always ships" },
  { title: "Every change", text: "logged, approved, locked" },
];

// `data-dark-hero` switches the site header to its dark colors (see SiteNav).
export function HeroSection() {
  return (
    <section data-dark-hero className="overflow-clip bg-ink text-on-dark">
      <div className="mx-auto grid max-w-page items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:py-20">
        <div className="flex flex-col items-start gap-6">
          <p className="flex items-center gap-2.5 rounded-full border border-muted bg-body py-1.5 pr-4 pl-2 text-sm font-semibold text-primary-soft">
            <span className="flex size-5.5 items-center justify-center rounded-full bg-primary">
              <span className="size-2 rounded-full bg-canvas" />
            </span>
            Warehouse and supply chain, live
          </p>
          <h1 className="text-display text-canvas">
            From supplier to doorstep,{" "}
            <span className="text-highlight">
              every case{" "}
              <span className="whitespace-nowrap underline decoration-primary decoration-4 underline-offset-8">
                in sight.
              </span>
            </span>
          </h1>
          <p className="max-w-lg text-lg leading-relaxed">
            Purchase orders, receiving, shelves, picking, transfers and delivery in one system. The
            batch that expires first ships first, and the reorder planner warns you before shelves
            go empty.
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink href="/register-company" className="min-h-13">
              Start free trial
            </ButtonLink>
            <ButtonLink href="/login" variant="ghostOnDark" className="min-h-13">
              Explore the live demo
            </ButtonLink>
          </div>
          <p className="text-lg font-bold text-primary-soft">
            30-day free trial, no payment needed
          </p>
          <dl className="grid w-full gap-4 border-t border-body pt-5 sm:grid-cols-3">
            {FACTS.map((fact) => (
              <div key={fact.title}>
                <dt className="text-xl font-bold text-canvas">{fact.title}</dt>
                <dd className="text-sm">{fact.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative">
          <Image
            src="/images/landing/hero-warehouse.webp"
            alt="Warehouse seen from above: racks of boxes, a forklift by the receiving dock, a packing conveyor, and a truck and a van at two docks"
            width={1100}
            height={860}
            preload
            fetchPriority="high"
            sizes="(min-width: 1240px) 564px, (min-width: 1024px) 46vw, 92vw"
            className="h-auto w-full rounded-md"
          />
          <FloatingLabel dotClassName="bg-success" className="-top-4 left-3">
            Dock 1 · PO-1042 unloading
          </FloatingLabel>
          <FloatingLabel
            dotClassName="bg-canvas"
            className="top-2/5 right-3 bg-primary text-on-primary lg:-right-4"
          >
            SF-07 · putting away to B-07-1
          </FloatingLabel>
          <FloatingLabel dotClassName="bg-primary" className="-bottom-4 left-6">
            Dock 2 · van loading parcels
          </FloatingLabel>
        </div>
      </div>
    </section>
  );
}

type TFloatingLabelProps = {
  dotClassName: string;
  className: string;
  children: string;
};

function FloatingLabel(props: TFloatingLabelProps) {
  const { dotClassName, className, children } = props;

  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute flex items-center gap-2 rounded-sm bg-canvas px-3 py-2 text-xs font-semibold whitespace-nowrap text-ink shadow-float",
        className,
      )}
    >
      <span className={cn("size-2 rounded-full", dotClassName)} />
      {children}
    </span>
  );
}
