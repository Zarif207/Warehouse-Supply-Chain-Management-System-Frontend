const previewMetrics = [
  { label: "Products", value: "1,248" },
  { label: "Warehouses", value: "04" },
  { label: "Open orders", value: "86" },
] as const;

const previewStock = [
  { name: "Packaging boxes", code: "SKU-1042", level: 84 },
  { name: "Cotton rolls", code: "SKU-2081", level: 62 },
  { name: "Shipping labels", code: "SKU-3105", level: 28 },
] as const;

export function AuthInventoryPreview() {
  return (
    <section
      aria-label="Sample inventory preview"
      className="mt-8 rounded-lg border border-hairline bg-surface-card p-5 shadow-airbnb sm:p-6"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-micro-label tracking-wider text-muted">
            WORKSPACE PREVIEW
          </p>
          <h3 className="mt-1 text-lg font-semibold text-ink">
            Inventory snapshot
          </h3>
        </div>

        <span className="shrink-0 rounded-full bg-surface-soft px-3 py-1 text-badge text-muted">
          Sample data
        </span>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
        {previewMetrics.map((metric) => (
          <div
            key={metric.label}
            className="min-w-0 rounded-md border border-hairline-soft bg-surface-soft p-2.5 sm:p-4"
          >
            <p className="text-xs leading-relaxed text-muted">
              {metric.label}
            </p>
            <p className="mt-2 text-lg font-semibold tracking-tight text-ink sm:text-2xl">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 border-t border-hairline-soft pt-5">
        <p className="mb-4 text-sm font-semibold text-ink">
          Stock availability
        </p>

        <div className="space-y-4">
          {previewStock.map((item) => (
            <div key={item.code}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">
                    {item.name}
                  </p>
                  <p className="mt-1 text-xs text-muted">{item.code}</p>
                </div>

                <span className="shrink-0 text-sm font-medium text-body">
                  {item.level}%
                </span>
              </div>

              <div
                role="progressbar"
                aria-label={`${item.name} availability`}
                aria-valuenow={item.level}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-2 overflow-hidden rounded-full bg-surface-strong"
              >
                <div
                  className="h-full rounded-full bg-primary transition-[width] duration-300"
                  style={{ width: `${item.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
