import { ChevronDown } from "lucide-react";

const rules = [
  {
    title: "Approval limits",
    text: "The owner approves purchase orders, or lets a manager approve up to a set amount. The owner is always told.",
  },
  {
    title: "Automatic alerts",
    text: "Low stock, late deliveries, batches close to expiry, overdue shop payments and transfer differences, each one linking to the page that fixes it.",
  },
  {
    title: "Emails that matter",
    text: "Invitations, approved orders for suppliers, tracking links and delivery codes for shops, and recall emails. Every email is saved and can be resent.",
  },
];

// A sample approval, from docs/design Home.
const approvalSteps = [
  "Owner · Tanvir Rahman",
  "Manager approval limit · ৳50,000",
  "Nusrat approves PO-1046 · ৳40,000",
  "Owner notified · 10:42",
  "PO-1047 · ৳60,000 waits for the owner",
];

export function RulesSection() {
  return (
    <section
      id="rules"
      aria-labelledby="rules-heading"
      className="scroll-mt-20 border-t border-hairline"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-6">
          <p className="text-caption text-primary-active">Your rules</p>
          <h2 id="rules-heading" className="text-display-lg">
            You decide who signs off, and everyone sees why.
          </h2>
          <div className="divide-y divide-hairline border-y border-hairline">
            {rules.map((rule, index) => (
              <details key={rule.title} name="rules" open={index === 0} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-title-md [&::-webkit-details-marker]:hidden">
                  {rule.title}
                  <ChevronDown
                    className="size-5 shrink-0 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-body-md text-muted">{rule.text}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5 rounded-md bg-ink p-6 text-canvas sm:p-8">
          <p className="text-title-md">Purchase order approval</p>
          <ol className="flex flex-col gap-3">
            {approvalSteps.map((step, index) => (
              <li key={step} className="flex items-center gap-3 text-body-md">
                <span
                  className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-caption-sm"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-canvas/15 pt-5 text-body-sm">
            <dt className="text-border-strong">Manager</dt>
            <dd>Nusrat Akter</dd>
            <dt className="text-border-strong">When</dt>
            <dd>Can approve up to ৳50,000</dd>
            <dt className="text-border-strong">Ask</dt>
            <dd>The owner, who is always notified</dd>
          </dl>
        </div>
      </div>
    </section>
  );
}
