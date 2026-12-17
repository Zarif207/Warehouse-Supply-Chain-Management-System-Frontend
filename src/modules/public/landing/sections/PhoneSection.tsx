import { Globe, ScanBarcode, WifiOff, type LucideIcon } from "lucide-react";

type TPhonePoint = {
  icon: LucideIcon;
  label: string;
  value: string;
};

const points: TPhonePoint[] = [
  { icon: Globe, label: "Open in", value: "Any phone browser" },
  { icon: ScanBarcode, label: "Scan with", value: "The camera" },
  { icon: WifiOff, label: "No signal?", value: "Scans wait offline" },
];

// Sample numbers from docs/design Home.
const phoneStats = [
  { value: "466", label: "to be packed" },
  { value: "21", label: "to be shipped" },
  { value: "14", label: "to be delivered" },
  { value: "13,215", label: "in hand" },
];

export function PhoneSection() {
  return (
    <section aria-labelledby="phone-heading" className="border-t border-hairline">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-6">
          <p className="text-caption text-primary-active">With you everywhere</p>
          <h2 id="phone-heading" className="text-display-lg">
            Works in the phone in your pocket
          </h2>
          <ul className="flex flex-col gap-3">
            {points.map((point) => (
              <li
                key={point.label}
                className="flex items-center gap-4 rounded-md border border-hairline p-4"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-ink text-canvas">
                  <point.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col">
                  <span className="text-caption-sm text-muted">{point.label}</span>
                  <span className="text-title-md">{point.value}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="mx-auto w-full max-w-xs rounded-xl border-4 border-ink bg-surface-soft p-5"
          aria-hidden="true"
        >
          <p className="text-title-md">Dashboard</p>
          <ul className="mt-4 flex flex-col gap-3">
            {phoneStats.map((stat) => (
              <li
                key={stat.label}
                className="flex items-baseline justify-between rounded-md bg-canvas px-4 py-3"
              >
                <strong className="text-title-md">{stat.value}</strong>
                <span className="text-body-sm text-muted">{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
