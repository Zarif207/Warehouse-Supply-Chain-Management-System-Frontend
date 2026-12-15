// Demo data: 4 shelf levels × 6 bays. Values are fill ratios (0–1).
const levels = [
  [0.9, 0.75, 0.6, 0.95, 0.4, 0.82],
  [0.55, 0.62, 0.88, 0.7, 0.66, 0.3],
  [0.8, 0.14, 0.45, 0.92, 0.77, 0.58],
  [0.35, 0.68, 0.96, 0.5, 0.1, 0.72],
];
const LOW = 0.2;
const highlight = { level: 3, bay: 4 }; // A-04-05

function binCode(level: number, bay: number) {
  return `A-${String(level + 1).padStart(2, "0")}-${String(bay + 1).padStart(2, "0")}`;
}

export function RackView() {
  return (
    <figure className="relative" aria-label="Aisle A stock levels, two bins below reorder point">
      <div className="rounded-lg bg-navy p-3 sm:p-4">
        <div className="mb-3 flex items-baseline justify-between px-1 text-white">
          <span className="font-bold [font-stretch:115%]">Aisle A</span>
          <span className="text-sm text-white/60">24 bins, 2 low</span>
        </div>

        <div className="flex flex-col gap-2">
          {[...levels].reverse().map((row, ri) => {
            const level = levels.length - 1 - ri;
            return (
              <div
                key={level}
                className="grid grid-cols-6 gap-1.5 border-b-4 border-white/15 pb-1.5"
              >
                {row.map((fill, bay) => {
                  const low = fill < LOW;
                  const active = level === highlight.level && bay === highlight.bay;
                  return (
                    <div
                      key={bay}
                      title={`${binCode(level, bay)}: ${Math.round(fill * 100)}% full`}
                      className={`relative h-12 overflow-hidden rounded-sm bg-white/8 sm:h-14 ${
                        active ? "ring-2 ring-floor ring-offset-2 ring-offset-navy" : ""
                      }`}
                    >
                      <div
                        className={`stock-bar absolute inset-x-0 bottom-0 ${low ? "bg-floor" : "bg-white/85"}`}
                        style={{
                          height: `${fill * 100}%`,
                          ["--delay" as string]: `${(level * 6 + bay) * 35}ms`,
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* Painted floor line */}
      <div className="mx-2 mt-3 h-2 rounded-full bg-floor" aria-hidden="true" />

      {/* Pallet label for the highlighted bin */}
      <figcaption className="mt-5 w-full rounded-md border border-navy/15 bg-label p-4 shadow-[0_1px_0_#14243b1a] sm:absolute sm:-bottom-14 sm:-left-10 sm:mt-0 sm:w-64">
        <div className="flex items-baseline justify-between">
          <span className="text-xl font-extrabold tabular-nums [font-stretch:120%]">
            {binCode(highlight.level, highlight.bay)}
          </span>
          <span className="rounded-sm bg-floor px-1.5 py-0.5 text-xs font-semibold">Low stock</span>
        </div>
        <p className="mt-1 text-sm text-steel">Hex bolts M8 × 40 mm</p>
        <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
          <div>
            <dt className="text-steel">On hand</dt>
            <dd className="font-semibold tabular-nums">38 boxes</dd>
          </div>
          <div>
            <dt className="text-steel">Reorder at</dt>
            <dd className="font-semibold tabular-nums">50 boxes</dd>
          </div>
        </dl>
        <p className="mt-3 border-t border-navy/10 pt-3 text-sm">
          Purchase order sent to Ridgeway Supply
        </p>
      </figcaption>
    </figure>
  );
}
