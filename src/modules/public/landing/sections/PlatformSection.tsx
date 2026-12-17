import { cn } from "@/lib/cn";

// Both rows follow docs/design Home, "One platform".
const rows = [
  [
    "Purchase orders",
    "Supplier portal",
    "Receiving",
    "Quality check",
    "Batches and expiry",
    "Recall emails",
    "Warehouse map",
    "Transfers",
  ],
  [
    "Sales orders",
    "Reservation",
    "Pick lists",
    "Delivery code",
    "Shop dues",
    "Returns",
    "Phone scanning",
    "AI assistant",
  ],
];

export function PlatformSection() {
  return (
    <section
      aria-labelledby="platform-heading"
      className="border-t border-hairline bg-surface-soft"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="text-caption text-primary-active">One platform</p>
          <h2 id="platform-heading" className="text-display-lg">
            Every step of the flow, in one place
          </h2>
        </div>
        <div className="mt-12 flex flex-col gap-3">
          {rows.map((row, rowIndex) => (
            <ul key={rowIndex} className="flex flex-wrap gap-3">
              {row.map((item, index) => (
                <li
                  key={item}
                  className={cn(
                    "rounded-full px-5 py-3 text-title-sm",
                    (index + rowIndex) % 2 === 0
                      ? "bg-ink text-canvas"
                      : "bg-primary text-on-primary",
                  )}
                >
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
