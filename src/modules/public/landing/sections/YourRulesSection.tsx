import Image from "next/image";
import { formatTaka } from "@/lib/format";
import { RulesAccordion } from "@/modules/public/landing/sections/RulesAccordion";
import { SectionHeading, Underline } from "@/modules/public/ui/SectionHeading";

const APPROVAL_LOG = [
  "Owner · Tanvir Rahman",
  `Manager approval limit · ${formatTaka(50000)}`,
  `Nusrat approves PO-1046 · ${formatTaka(40000)}`,
  "Owner notified · 10:42",
  `PO-1047 · ${formatTaka(60000)} waits for the owner`,
];

const APPROVAL_RULE = [
  { label: "Manager", value: "Nusrat Akter" },
  { label: "When", value: `Can approve up to ${formatTaka(50000)}` },
  { label: "Ask", value: "The owner, who is always notified" },
];

export function YourRulesSection() {
  return (
    <section className="bg-surface-soft pb-20 lg:pb-24">
      <div className="mx-auto grid max-w-page items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Your rules"
            title={
              <>
                You decide who signs off, and <Underline>everyone sees why.</Underline>
              </>
            }
          />
          <RulesAccordion />
        </div>
        <ApprovalPreview />
      </div>
    </section>
  );
}

function ApprovalPreview() {
  return (
    <div aria-hidden="true" className="flex flex-col">
      <Image
        src="/images/landing/owner-at-desk.svg"
        alt=""
        width={400}
        height={440}
        className="mx-auto h-72 w-64 rounded-md object-cover"
      />
      <div className="relative -mt-12 rounded-md bg-canvas shadow-float sm:ml-24">
        <p className="rounded-t-md bg-primary px-5 py-3.5 font-semibold text-on-primary">
          Purchase order approval
        </p>
        <div className="flex flex-col gap-3 p-5 text-sm">
          {APPROVAL_RULE.map((row) => (
            <p key={row.label} className="flex items-center gap-3">
              <span className="w-16 shrink-0 text-muted">{row.label}</span>
              <span className="flex-1 rounded-sm border border-hairline px-3 py-2 font-semibold">
                {row.value}
              </span>
            </p>
          ))}
        </div>
      </div>
      <ol className="relative -mt-3 list-inside list-decimal rounded-md bg-ink p-5 text-sm leading-loose text-on-dark shadow-float sm:mr-24">
        {APPROVAL_LOG.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ol>
    </div>
  );
}
