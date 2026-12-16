import { ChevronDown } from "lucide-react";

type TFaqProps = {
  trialDays: number;
};

// Answers follow docs/PRD.md, "Registration and free trial" and "Subscription plans".
function getFaq(trialDays: number) {
  return [
    {
      question: "How does the free trial work?",
      answer: `Register with your email address or a Google account and enter your company name. The ${trialDays}-day trial starts at once. Payment runs in test mode, so no real money is charged.`,
    },
    {
      question: "What happens when the trial or the plan ends?",
      answer:
        "You cannot create purchase orders or receive goods. You can still view all your records, finish your open sales orders and record payments from shops.",
    },
    {
      question: "Who counts as a user?",
      answer:
        "The owner, managers and staff count as users. Suppliers do not, so you can invite as many suppliers as you need.",
    },
    {
      question: "Can I try it with sample data?",
      answer:
        "Yes. When you register, StockFlow asks whether to import demo data: products, suppliers, shops, employees, stock and past sales.",
    },
    {
      question: "Will the prices change?",
      answer:
        "The platform can change prices and limits later. The plans page in your settings always shows the current ones.",
    },
  ];
}

export function PricingFaqSection(props: TFaqProps) {
  const { trialDays } = props;
  const faq = getFaq(trialDays);

  return (
    <section aria-labelledby="faq-heading" className="border-t border-hairline">
      <div className="mx-auto w-full max-w-3xl px-4 py-20 sm:px-6">
        <h2 id="faq-heading" className="text-display-lg">
          Questions about plans
        </h2>
        <div className="mt-8 divide-y divide-hairline border-y border-hairline">
          {faq.map((item) => (
            <details key={item.question} className="group py-5">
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
