import { PhonePreview } from "@/modules/public/landing/previews/PhonePreview";
import { LineIcon } from "@/modules/public/ui/LineIcon";
import { SectionHeading, Underline } from "@/modules/public/ui/SectionHeading";
import { TextLink } from "@/modules/public/ui/TextLink";

const FACTS = [
  {
    lead: "Open in",
    title: "Any phone browser",
    iconPath: "M8 2h8a2 2 0 012 2v16a2 2 0 01-2 2H8a2 2 0 01-2-2V4a2 2 0 012-2zM11 18h2",
  },
  {
    lead: "Scan with",
    title: "The camera",
    iconPath: "M3 7V4h3M21 7V4h-3M3 17v3h3M21 17v3h-3M7 8v8M10 8v8M13 8v8M17 8v8",
  },
  {
    lead: "No signal?",
    title: "Scans wait offline",
    iconPath: "M7 18a5 5 0 010-10 6 6 0 0111 2 4 4 0 010 8z",
  },
];

export function EverywhereSection() {
  return (
    <section data-on-primary className="overflow-clip bg-primary pt-20 lg:pt-24">
      <div className="mx-auto grid max-w-page items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <div className="flex flex-col gap-6 lg:pb-24">
          <SectionHeading
            onPrimary
            eyebrow="With you everywhere"
            title={
              <>
                Works in the phone <Underline onPrimary>in your pocket</Underline>
              </>
            }
          />
          <ul className="flex flex-wrap gap-3">
            {FACTS.map((fact) => (
              <li
                key={fact.title}
                className="flex min-h-14 items-center gap-3 rounded-sm bg-ink px-4 text-canvas"
              >
                <LineIcon path={fact.iconPath} />
                <span className="leading-tight">
                  <span className="block text-xs">{fact.lead}</span>
                  <span className="font-semibold">{fact.title}</span>
                </span>
              </li>
            ))}
          </ul>
          <TextLink href="/features" className="text-on-primary">
            See the staff phone screens
          </TextLink>
        </div>
        <div aria-hidden="true" className="flex justify-center gap-6 lg:justify-end">
          <PhonePreview
            className="-mb-12"
            tasks={[
              { count: "466", label: "To be packed", tone: "primary" },
              { count: "21", label: "To be shipped", tone: "primary" },
              { count: "14", label: "To be delivered", tone: "highlight" },
              { count: "208", label: "To be invoiced", tone: "success" },
            ]}
          />
          <OfflineScanPreview />
        </div>
      </div>
    </section>
  );
}

// Second phone: the offline queue from the PRD's barcode scanning example.
function OfflineScanPreview() {
  return (
    <div className="mt-14 -mb-12 hidden w-52 flex-col rounded-4xl bg-ink p-2.5 text-xs text-ink shadow-float sm:flex">
      <div className="flex flex-1 flex-col gap-2 rounded-3xl bg-surface-soft p-3 pt-5">
        <p className="text-center font-semibold">Receiving</p>
        <div className="flex justify-center rounded-sm bg-ink py-8 text-canvas">
          <LineIcon path={FACTS[1].iconPath} className="size-16" />
        </div>
        <p className="rounded-sm bg-warning-soft p-2.5 font-semibold text-warning">
          10 scans waiting
        </p>
        <p className="rounded-sm bg-canvas p-2.5 text-muted">
          They are sent when the internet returns.
        </p>
      </div>
    </div>
  );
}
