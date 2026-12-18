export type TSolutionsDetail = {
  id: string;
  label: string;
  title: string;
  intro: string;
  problems: string[];
  setup: { title: string; description: string }[];
};

type TSolutionsDetailSectionProps = {
  solution: TSolutionsDetail;
};

export function SolutionsDetailSection(props: TSolutionsDetailSectionProps) {
  const { solution } = props;

  return (
    <section
      aria-labelledby="solutions-detail-title"
      className="border-t border-hairline bg-canvas text-ink"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div className="flex flex-col gap-5">
          <p className="flex items-center gap-2 text-caption font-medium text-primary">
            <span aria-hidden className="h-0.5 w-3 bg-primary" />
            {solution.label}
          </p>

          <h2
            id="solutions-detail-title"
            className="max-w-md text-3xl font-bold tracking-tight sm:text-4xl"
          >
            {solution.title}
          </h2>

          <p className="max-w-md text-body-md text-muted">{solution.intro}</p>

          <h3 className="pt-2 text-body-sm font-semibold">What goes wrong today</h3>

          <ul className="flex flex-col gap-3">
            {solution.problems.map((problem) => (
              <li
                key={problem}
                className="flex items-center gap-3 rounded-xl border border-primary/20 bg-white px-4 py-3 text-body-sm"
              >
                <CrossIcon />
                {problem}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-body-sm font-semibold">How StockFlow is set up for you</h3>

          <ul className="flex flex-col gap-3">
            {solution.setup.map((item) => (
              <li
                key={item.title}
                className="flex items-center gap-4 rounded-xl border border-hairline bg-white p-4 shadow-sm"
              >
                <span
                  aria-hidden
                  className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-canvas"
                >
                  <CheckIcon />
                </span>
                <div className="flex flex-col gap-0.5">
                  <p className="text-body-sm font-semibold">{item.title}</p>
                  <p className="text-caption text-muted">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function CrossIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className="size-3.5 shrink-0 text-primary"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.5 8.5l3 3 6-7" />
    </svg>
  );
}
