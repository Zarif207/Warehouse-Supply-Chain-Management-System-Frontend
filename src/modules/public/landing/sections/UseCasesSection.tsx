import { Layers, TrendingUp, TriangleAlert, type LucideIcon } from "lucide-react";

type TUseCase = {
  icon: LucideIcon;
  title: string;
  text: string;
};

const useCases: TUseCase[] = [
  {
    icon: TriangleAlert,
    title: "Recall a faulty batch",
    text: "Block a batch in every warehouse at once, see every shop that received it, and email them in one click.",
  },
  {
    icon: TrendingUp,
    title: "Ride out sales spikes",
    text: "Eid rush or one huge order: reservations and the reorder planner stop you promising stock you don't have.",
  },
  {
    icon: Layers,
    title: "Control every warehouse",
    text: "See stock in each building down to the shelf, move it between sites in a few clicks, and report on each one.",
  },
];

export function UseCasesSection() {
  return (
    <section
      aria-labelledby="use-cases-heading"
      className="border-t border-hairline bg-surface-soft"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="text-caption text-primary-active">Built for real warehouses</p>
          <h2 id="use-cases-heading" className="text-display-lg">
            Change the way you run your warehouse
          </h2>
        </div>
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {useCases.map((item) => (
            <li
              key={item.title}
              className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6"
            >
              <span className="flex size-12 items-center justify-center rounded-md bg-ink text-canvas">
                <item.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="text-title-md">{item.title}</h3>
              <p className="text-body-sm text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
