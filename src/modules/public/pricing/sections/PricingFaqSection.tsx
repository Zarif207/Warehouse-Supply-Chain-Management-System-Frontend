import { ChevronDown } from "lucide-react";

// Answers follow docs/design Pricing, "Billing questions", and docs/PRD.md "Subscription plans".
const faq = [
  {
    question: "What happens when I outgrow my plan?",
    answer:
      "We tell you before you hit the limit. You can't add another warehouse or invite another user past your plan's limit until you upgrade.",
  },
  {
    question: "Is any real money charged?",
    answer:
      "No. Plan payments run in test mode for now. When the trial or plan ends, you can still view every record, finish open sales orders and record shop payments.",
  },
  {
    question: "Do supplier logins count as users?",
    answer: "No. Suppliers using the portal are free on both plans.",
  },
  {
    question: "Can I export my data if I leave?",
    answer: "Any time, as CSV, including the full stock ledger. Your data is yours.",
  },
];

export function PricingFaqSection() {
  return (
    <section aria-labelledby="faq-heading" className="border-t border-hairline bg-surface-soft">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div className="flex flex-col gap-3">
          <p className="text-caption text-primary-active">Billing questions</p>
          <h2 id="faq-heading" className="text-display-lg">
            The fine print, in large print.
          </h2>
        </div>
        <div className="divide-y divide-hairline border-y border-hairline">
          {faq.map((item, index) => (
            <details key={item.question} open={index === 0} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-title-md [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown
                  className="size-5 shrink-0 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-body-md text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
