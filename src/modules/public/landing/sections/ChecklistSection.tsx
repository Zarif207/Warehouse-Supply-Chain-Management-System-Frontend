import { Check } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";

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
      className="border-t border-hairline bg-surface-soft"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-3">
            <p className="text-caption text-primary-active">At your fingertips</p>
            <h2 id="checklist-heading" className="text-display-lg">
              Know your stock and grow your business
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/register-company">Start free trial</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/login">Explore demo account</Link>
            </Button>
          </div>
        </div>
        <ul className="mt-12 grid gap-x-10 gap-y-4 md:grid-cols-2">
          {checks.map((item) => (
            <li key={item} className="flex items-start gap-3 text-body-md">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary">
                <Check className="size-4" aria-hidden="true" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
