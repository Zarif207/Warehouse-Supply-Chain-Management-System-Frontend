import Image from "next/image";
import { Link } from "@/components/navigation/Link";
import { Heading } from "@/modules/shared/site/Heading";
import { SiteButton } from "@/modules/shared/site/SiteButton";

const useCases = [
  {
    art: "recall",
    title: "Recall a faulty batch",
    text: "Block a batch in every warehouse at once, see every shop that received it, and email them in one click.",
  },
  {
    art: "spikes",
    title: "Ride out sales spikes",
    text: "Eid rush or one huge order: reservations and the reorder planner stop you promising stock you don't have.",
  },
  {
    art: "warehouses",
    title: "Control every warehouse",
    text: "See stock in each building down to the shelf, move it between sites in a few clicks, and report on each one.",
  },
];

export function UseCasesSection() {
  return (
    <section aria-labelledby="use-cases-heading" className="bg-surface-soft py-24">
      <div className="mx-auto max-w-310 px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Heading id="use-cases-heading" eyebrow="Built for real warehouses">
            Change the way you run <span className="site-mark">your warehouse</span>
          </Heading>
          <SiteButton href="/features" tone="white" className="w-fit">
            See every feature
          </SiteButton>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {useCases.map((item) => (
            <li
              key={item.title}
              className="flex flex-col gap-4 rounded-md bg-canvas p-8 transition hover:-translate-y-1 hover:shadow-float"
            >
              <Image src={`/website/${item.art}.svg`} alt="" width={120} height={92} unoptimized />
              <h3 className="text-display-sm">{item.title}</h3>
              <p className="text-body-md text-muted">{item.text}</p>
              <Link href="/features" className="mt-auto w-fit font-semibold text-site-strong">
                Learn more →
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
