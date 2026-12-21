import { Heading } from "@/modules/shared/site/Heading";
import { VideoDialog } from "./VideoDialog";

// Sample numbers from the design. Real numbers come from the dashboard.
const activity = [
  { value: "228", label: "To be packed" },
  { value: "6", label: "To be shipped" },
  { value: "10", label: "To be delivered" },
  { value: "474", label: "To be paid" },
];
const details = [
  ["Low stock items", "7"],
  ["All categories", "39"],
  ["All items", "214"],
  ["Expiring in 30 days", "12"],
];
const selling = [
  ["Mango juice", "231 cs"],
  ["Rice 5kg", "2,940"],
  ["Green tea", "412"],
];
const menu = ["Home", "Stock", "Sales", "Purchases", "Warehouses", "Reports", "AI assistant"];
const card = "rounded-sm border border-hairline-soft bg-canvas p-3";

export function ShowcaseSection() {
  return (
    <section id="features" aria-labelledby="showcase-heading" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-310 px-4 sm:px-8">
        <Heading id="showcase-heading" eyebrow="Engineered for growth" align="center">
          Meet the warehouse software that <span className="site-mark">keeps up</span> with you
        </Heading>

        <div className="relative mx-auto mt-14 max-w-5xl">
          {/* Laptop */}
          <div
            aria-hidden="true"
            className="overflow-clip rounded-lg border-8 border-ink bg-surface-soft"
          >
            <div className="flex text-caption-sm">
              <div className="hidden w-40 flex-col gap-2.5 bg-ink p-4 text-border-strong md:flex">
                <span className="pb-2 font-bold text-canvas">StockFlow</span>
                {menu.map((entry) => (
                  <span key={entry}>{entry}</span>
                ))}
              </div>
              <div className="grid flex-1 gap-3 p-3 sm:grid-cols-3">
                <div className={`${card} sm:col-span-2`}>
                  <p className="font-bold">Sales activity</p>
                  <div className="mt-2 grid grid-cols-4 gap-2 text-center">
                    {activity.map((item) => (
                      <p key={item.label}>
                        <span className="block text-display-sm">{item.value}</span>
                        <span className="text-muted">{item.label}</span>
                      </p>
                    ))}
                  </div>
                </div>
                <div className={card}>
                  <p className="font-bold">Inventory summary</p>
                  <p className="mt-2 flex justify-between">
                    Quantity in hand <strong>13,215</strong>
                  </p>
                  <p className="flex justify-between">
                    To be received <strong>168</strong>
                  </p>
                </div>
                <div className={card}>
                  <p className="font-bold">Product details</p>
                  {details.map(([name, value]) => (
                    <p key={name} className="mt-1 flex justify-between">
                      {name} <strong>{value}</strong>
                    </p>
                  ))}
                </div>
                <div className={`${card} sm:col-span-2`}>
                  <p className="font-bold">Top selling items</p>
                  <div className="mt-2 grid grid-cols-3 gap-2 text-center">
                    {selling.map(([name, value]) => (
                      <p key={name} className="rounded-sm bg-surface-soft py-4">
                        <span className="block">{name}</span>
                        <strong className="text-title-md">{value}</strong>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Phone */}
          <div
            aria-hidden="true"
            className="absolute -right-2 -bottom-8 hidden w-44 animate-float rounded-xl border-6 border-ink bg-surface-soft p-3 text-caption-sm lg:block"
          >
            <p className="font-bold">Dashboard</p>
            {activity.map((item) => (
              <p key={item.label} className={`${card} mt-2 flex items-baseline gap-2`}>
                <strong className="text-title-sm">{item.value}</strong>
                <span className="text-muted">{item.label}</span>
              </p>
            ))}
          </div>

          <VideoDialog />
        </div>
      </div>
    </section>
  );
}
