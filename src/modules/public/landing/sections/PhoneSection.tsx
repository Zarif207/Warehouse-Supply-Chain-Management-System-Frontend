import { Globe, ScanBarcode, WifiOff, type LucideIcon } from "lucide-react";
import { Eyebrow } from "@/modules/shared/site/Eyebrow";

const points: { icon: LucideIcon; label: string; value: string }[] = [
  { icon: Globe, label: "Open in", value: "Any phone browser" },
  { icon: ScanBarcode, label: "Scan with", value: "The camera" },
  { icon: WifiOff, label: "No signal?", value: "Scans wait offline" },
];

// Sample numbers from the design.
const phoneStats = [
  ["466", "to be packed"],
  ["21", "to be shipped"],
  ["14", "to be delivered"],
  ["208", "to be invoiced"],
  ["13,215", "in hand"],
];

export function PhoneSection() {
  return (
    <section aria-labelledby="phone-heading" className="overflow-clip bg-site py-24 text-canvas">
      <div className="mx-auto grid max-w-310 items-center gap-12 px-4 sm:px-8 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <Eyebrow tone="onRed">With you everywhere</Eyebrow>
          <h2 id="phone-heading" className="text-section">
            Works in the phone in your pocket
          </h2>
          <ul className="flex flex-col gap-3">
            {points.map((point) => (
              <li key={point.label} className="flex items-center gap-4 rounded-md bg-canvas/15 p-4">
                <point.icon className="size-6" aria-hidden="true" />
                <span>
                  <span className="block text-caption-sm">{point.label}</span>
                  <span className="text-title-md">{point.value}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* A tablet and a phone lying at an angle */}
        <div
          aria-hidden="true"
          className="relative mx-auto h-100 w-full max-w-md text-ink perspective-distant"
        >
          <div className="site-tilt-laptop absolute top-8 left-0 flex w-full max-w-80 flex-col gap-3 rounded-lg border-8 border-ink bg-surface-soft p-4 shadow-float">
            <p className="rounded-sm bg-canvas p-3">
              <strong className="block">Sales activity</strong>
              <span className="text-display-lg">458</span> To be packed
            </p>
            <p className="rounded-sm bg-canvas p-3">
              <strong className="block">Inventory summary</strong>
              <span className="text-display-lg">13,215</span> In hand
            </p>
          </div>
          <div className="site-tilt-phone absolute right-0 bottom-0 w-48 rounded-xl border-6 border-ink bg-surface-soft p-3 text-caption-sm shadow-float">
            <p className="font-bold">Dashboard</p>
            {phoneStats.map(([value, label]) => (
              <p key={label} className="mt-2 rounded-sm bg-canvas px-3 py-2">
                <strong>{value}</strong> {label}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
