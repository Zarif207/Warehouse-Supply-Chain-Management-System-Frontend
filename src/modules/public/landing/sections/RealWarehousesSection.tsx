import Image from "next/image";
import { ButtonLink } from "@/modules/public/ui/ButtonLink";
import { CheckList } from "@/modules/public/ui/CheckList";
import { Highlight, SectionHeading } from "@/modules/public/ui/SectionHeading";
import { TextLink } from "@/modules/public/ui/TextLink";

const FEATURES = [
  {
    title: "Recall a faulty batch",
    text: "Block a batch in every warehouse at once, see every shop that received it, and email them in one click.",
    image: "/images/landing/recall-batch.svg",
    linkContext: "about batch recalls",
  },
  {
    title: "Ride out sales spikes",
    text: "Eid rush or one huge order: reservations and the reorder planner stop you promising stock you don't have.",
    image: "/images/landing/sales-spikes.svg",
    linkContext: "about sales spikes",
  },
  {
    title: "Control every warehouse",
    text: "See stock in each building down to the shelf, move it between sites in a few clicks, and report on each one.",
    image: "/images/landing/control-warehouses.svg",
    linkContext: "about several warehouses",
  },
];

const CHECKS = [
  "Shelf-level tracking with barcode scanning",
  "Batches and expiry dates, first expiry ships first",
  "Enter cartons, count in pieces",
  "A reorder planner that never orders by itself",
  "Count and correct stock with approval",
  "Prices include VAT, no surprises on invoices",
  "Ready-made answers and an AI assistant",
  "Roles and permissions for every person",
  "A supplier portal; shops get tracking links",
  "Every warehouse in one view",
];

export function RealWarehousesSection() {
  return (
    <section className="bg-surface-soft py-20 lg:py-24">
      <div className="mx-auto flex max-w-page flex-col gap-10 px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Built for real warehouses"
            title={
              <>
                Change the way you run <Highlight>your warehouse</Highlight>
              </>
            }
          />
          <ButtonLink href="/features" variant="outline" className="shrink-0">
            See every feature
          </ButtonLink>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <article
              key={feature.title}
              className="flex flex-col items-start gap-3.5 rounded-md bg-canvas p-8 transition hover:shadow-float motion-safe:hover:-translate-y-1 motion-reduce:transition-none"
            >
              <Image src={feature.image} alt="" width={120} height={92} />
              <h3 className="text-2xl font-bold">{feature.title}</h3>
              <p className="pb-1 leading-relaxed text-body">{feature.text}</p>
              <TextLink href="/features" context={feature.linkContext} className="mt-auto">
                Learn more
              </TextLink>
            </article>
          ))}
        </div>
        <CheckList
          items={CHECKS}
          className="grid gap-x-9 gap-y-4 rounded-md bg-canvas p-8 sm:grid-cols-2"
        />
      </div>
    </section>
  );
}
