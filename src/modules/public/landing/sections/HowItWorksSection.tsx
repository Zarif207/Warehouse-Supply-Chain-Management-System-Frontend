const steps = [
  {
    title: "Buy",
    text: "A manager orders from a supplier. The owner approves it, or a manager does, up to the amount the owner sets.",
  },
  {
    title: "Receive and store",
    text: "Staff count the delivery. Damaged pieces go to quarantine, and good pieces go to a shelf.",
  },
  {
    title: "Sell",
    text: "A sales rep enters an order for a shop. The system reserves the stock that expires first.",
  },
  {
    title: "Deliver and collect",
    text: "Staff pick and pack the order. A delivery person hands it over and records what the shop paid.",
  },
  {
    title: "Stay in control",
    text: "Dues, alerts and batch recalls stay up to date, so nothing is lost between steps.",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="scroll-mt-20 border-t border-hairline bg-surface-soft"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 id="how-heading" className="text-display-lg">
            How one order moves through StockFlow
          </h2>
          <p className="text-body-md text-muted">
            Follow a batch of goods from your supplier to a shop and back into your records.
          </p>
        </div>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-3">
              <span
                className="flex size-10 items-center justify-center rounded-full bg-ink text-title-sm text-canvas"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <h3 className="text-title-md">{step.title}</h3>
              <p className="text-body-sm text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
