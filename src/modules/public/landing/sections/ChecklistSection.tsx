import { Check } from "lucide-react";
import Image from "next/image";
import { Heading } from "@/modules/shared/site/Heading";
import { SiteButton } from "@/modules/shared/site/SiteButton";

const checks = [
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

export function ChecklistSection() {
  return (
    <section
      aria-labelledby="checklist-heading"
      className="bg-linear-to-b from-site-tint to-canvas py-24"
    >
      <div className="mx-auto max-w-310 px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Heading id="checklist-heading" eyebrow="At your fingertips">
            Know your stock and <span className="site-underline">grow your business</span>
          </Heading>
          <div className="flex flex-col gap-3 sm:flex-row">
            <SiteButton href="/register-company">Start free trial</SiteButton>
            <SiteButton href="/login" tone="white">
              Explore demo account
            </SiteButton>
          </div>
        </div>
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
          <Image
            src="/website/stock-check.svg"
            alt="Illustration: a warehouse manager checks stock on a tablet between shelves of boxes"
            width={600}
            height={440}
            unoptimized
            className="w-full rounded-lg"
          />
          <ul className="flex flex-col gap-4">
            {checks.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-site text-canvas">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
