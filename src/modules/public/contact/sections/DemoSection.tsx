import { SceneCard } from "@/modules/shared/scene3d/SceneCard";
import { Eyebrow } from "@/modules/shared/site/Eyebrow";
import { Mascot } from "@/modules/shared/site/Mascot";
import { DemoForm } from "./DemoForm";

const agenda = [
  ["5 min", "How your stock moves today, and where it leaks"],
  ["10 min", "A delivery received, shelved, picked and shipped, live"],
  ["5 min", "Your questions, and a plan to move off spreadsheets"],
];
// Sample contact details from the design.
const details = [
  ["Email", "hello@stockflow.example"],
  ["Phone", "01700-555-000"],
  ["Office", "Banani, Dhaka"],
  ["Hours", "Sat to Thu, 9:00 to 18:00"],
];

export function DemoSection() {
  return (
    <section aria-labelledby="demo-heading" className="py-16">
      <div className="mx-auto grid max-w-310 items-start gap-12 px-4 sm:px-8 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <Eyebrow>Book a demo</Eyebrow>
          <h1 id="demo-heading" className="text-page">
            Twenty minutes. Your products. <span className="site-underline">Your warehouse.</span>
          </h1>
          <p className="text-lead text-muted">
            We set up a sample of your own stock before the call, so you see StockFlow working on
            things you actually sell.
          </p>
          <div className="relative">
            <SceneCard
              name="deliver"
              label="A delivery van outside the StockFlow office"
              caption="Visit us · Banani, Dhaka"
            />
            <Mascot says="Tea is on us!" className="absolute top-2 right-3" />
          </div>
          <ol className="flex flex-col gap-3">
            {agenda.map(([time, text]) => (
              <li key={text} className="flex gap-4">
                <span className="w-14 shrink-0 font-bold text-site-strong">{time}</span>
                {text}
              </li>
            ))}
          </ol>
          <dl className="grid gap-4 border-t border-hairline pt-6 sm:grid-cols-2">
            {details.map(([term, value]) => (
              <div key={term}>
                <dt className="text-caption-sm text-muted">{term}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <DemoForm />
      </div>
    </section>
  );
}
