import Image from "next/image";
import { SectionHeading, Underline } from "@/modules/public/ui/SectionHeading";

const STEPS = [
  "Ship docks, crane loads the truck",
  "Truck backs into Dock 1",
  "Van takes the order out",
  "Shop and home deliveries",
];

export function SupplyChainSection() {
  return (
    <section className="bg-canvas pt-20">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <SectionHeading
          eyebrow="Scroll the supply chain"
          title={
            <>
              Follow one order from the ship to <Underline>a front door.</Underline>
            </>
          }
        />
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          The crane lifts the container, the truck reverses into our dock, and a van carries the
          order to a shop and a home.
        </p>
        <ol className="mt-6 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-body">
          {STEPS.map((step, index) => (
            <li key={step} className="flex items-center gap-2">
              <span className="flex size-6 items-center justify-center rounded-full bg-ink text-xs font-bold text-canvas">
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>
      <Image
        src="/images/landing/supply-chain-journey.webp"
        alt="A container truck backs into the StockFlow warehouse while a van waits at the next dock, on a road that leads to a shop"
        width={1440}
        height={560}
        sizes="100vw"
        className="mt-10 h-72 w-full object-cover sm:h-auto"
      />
    </section>
  );
}
