import {
  Bell,
  CalendarClock,
  ClipboardList,
  Map,
  PackageCheck,
  Repeat,
  ShoppingCart,
  Truck,
  Wallet,
  type LucideIcon,
} from "lucide-react";

type TFeature = {
  icon: LucideIcon;
  title: string;
  text: string;
};

// Each feature follows docs/PRD.md. Keep the wording true to what the product does.
const features: TFeature[] = [
  {
    icon: ClipboardList,
    title: "Purchase orders and supplier portal",
    text: "Send orders to suppliers. They accept or decline in a portal, or you record their answer from a phone call.",
  },
  {
    icon: PackageCheck,
    title: "Receiving and quality check",
    text: "Count what arrives, set damaged pieces aside and put the good ones on a shelf.",
  },
  {
    icon: CalendarClock,
    title: "Batches and expiry",
    text: "The batch that expires first is reserved first. A faulty batch can be blocked in every warehouse at once.",
  },
  {
    icon: ShoppingCart,
    title: "Sales orders and reservations",
    text: "Take orders from shops on a phone. Stock is reserved for each order, so you never sell the same piece twice.",
  },
  {
    icon: Wallet,
    title: "Shop payments and dues",
    text: "Record what each shop pays and owes. Set a credit limit and payment days for every shop.",
  },
  {
    icon: Truck,
    title: "Pick, pack and deliver",
    text: "Pick lists follow the order of your shelves. The shop gets a tracking link and a delivery code.",
  },
  {
    icon: Map,
    title: "Warehouse map",
    text: "Zones, racks and shelves on one map. Search for a product and see every shelf that holds it.",
  },
  {
    icon: Repeat,
    title: "Reorder planner",
    text: "See what to order and when, based on your last 30 days of sales. It never sends an order by itself.",
  },
  {
    icon: Bell,
    title: "Alerts and AI assistant",
    text: "Get warned about low stock and expiring batches, and ask questions about your business in plain words.",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="scroll-mt-20 border-t border-hairline"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 id="features-heading" className="text-display-lg">
            Everything a warehouse does, in one place
          </h2>
          <p className="text-body-md text-muted">
            From the first purchase order to the last payment from a shop, each step is recorded
            once and visible to the people who need it.
          </p>
        </div>
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <li key={feature.title} className="flex flex-col gap-3">
              <span className="flex size-12 items-center justify-center rounded-md bg-surface-soft">
                <feature.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="text-title-md">{feature.title}</h3>
              <p className="text-body-sm text-muted">{feature.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
