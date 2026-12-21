import { ChevronDown, Mail, PencilLine, Send, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { Heading } from "@/modules/shared/site/Heading";

const rules: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: PencilLine,
    title: "Approval limits",
    text: "The owner approves purchase orders, or lets a manager approve up to a set amount. The owner is always told.",
  },
  {
    icon: Mail,
    title: "Automatic alerts",
    text: "Low stock, late deliveries, batches close to expiry, overdue shop payments and transfer differences, each one linking to the page that fixes it.",
  },
  {
    icon: Send,
    title: "Emails that matter",
    text: "Invitations, approved orders for suppliers, tracking links and delivery codes for shops, and recall emails. Every email is saved and can be resent.",
  },
];

// A sample approval from the design.
const approvalSteps = [
  "Owner · Tanvir Rahman",
  "Manager approval limit · ৳50,000",
  "Nusrat approves PO-1046 · ৳40,000",
  "Owner notified · 10:42",
  "PO-1047 · ৳60,000 waits for the owner",
];

export function RulesSection() {
  return (
    <section id="rules" aria-labelledby="rules-heading" className="scroll-mt-20 py-24">
      <div className="mx-auto grid max-w-310 items-center gap-14 px-4 sm:px-8 lg:grid-cols-2">
        <div className="flex flex-col gap-8">
          <Heading id="rules-heading" eyebrow="Your rules">
            You decide who signs off, and <span className="site-underline">everyone sees why.</span>
          </Heading>
          <div className="divide-y divide-hairline border-y border-hairline">
            {rules.map((rule, index) => (
              <details key={rule.title} name="rules" open={index === 0} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center gap-4 text-title-md">
                  <rule.icon className="size-6 shrink-0" aria-hidden="true" />
                  {rule.title}
                  <ChevronDown
                    className="ml-auto size-5 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 pl-10 text-body-md text-muted">{rule.text}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="relative pb-6">
          <Image
            src="/website/approvals.svg"
            alt="Illustration: a team member works on a laptop at a desk"
            width={400}
            height={440}
            unoptimized
            className="w-full rounded-xl"
          />
          <ol className="mt-4 flex flex-col gap-2 sm:absolute sm:top-6 sm:-left-6 sm:mt-0">
            {approvalSteps.map((step, index) => (
              <li
                key={step}
                className="flex w-fit items-center gap-2 rounded-full bg-canvas px-3 py-2 text-caption-sm font-semibold shadow-float"
              >
                <span className="flex size-5 items-center justify-center rounded-full bg-site text-canvas">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <div className="mt-4 rounded-md bg-ink p-5 text-body-sm text-canvas shadow-float sm:absolute sm:right-4 sm:bottom-0 sm:mt-0">
            <p className="font-bold">Purchase order approval</p>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
              <dt className="text-border-strong">Manager</dt>
              <dd>Nusrat Akter</dd>
              <dt className="text-border-strong">When</dt>
              <dd>Can approve up to ৳50,000</dd>
              <dt className="text-border-strong">Ask</dt>
              <dd>The owner, who is always notified</dd>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
