import { Eyebrow } from "@/modules/shared/site/Eyebrow";

const stops = [
  ["receive", "Receiving"],
  ["bins", "Shelves"],
  ["reserve", "Reservations"],
  ["pick", "Picking"],
  ["transfer", "Transfers"],
  ["audit", "Counts and ledger"],
  ["ai", "AI"],
];

export function TourHeroSection() {
  return (
    <section
      aria-labelledby="tour-heading"
      className="bg-linear-to-b from-site-wash to-canvas py-20"
    >
      <div className="mx-auto flex max-w-310 animate-rise flex-col items-center gap-6 px-4 text-center sm:px-8">
        <Eyebrow>Product tour</Eyebrow>
        <h1 id="tour-heading" className="max-w-3xl text-page">
          Walk the warehouse with us. Dock <span className="site-underline">to doorstep.</span>
        </h1>
        <p className="max-w-2xl text-lead text-muted">
          Seven stops, each one a problem distributors fight every week, and how StockFlow handles
          it.
        </p>
        <nav aria-label="Tour stops" className="flex flex-wrap justify-center gap-2">
          {stops.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-full border border-hairline bg-canvas px-4 py-2 text-caption font-semibold hover:border-ink"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
