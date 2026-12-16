import { RackView } from "./RackView";

export function Hero({ status }: { status?: React.ReactNode }) {
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 pt-14 pb-24 sm:px-6 lg:min-h-160 lg:grid-cols-2 lg:gap-16 lg:py-20">
      <div>
        <h1 className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Know what&apos;s on every shelf.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-body">
          StockFlow tracks stock across all your warehouses, from purchase order to pick list, and
          reorders from your suppliers before a bin runs empty.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href="#"
            className="rounded-sm bg-primary px-6 py-3.5 text-center font-semibold text-on-primary hover:bg-primary-active active:bg-primary-active"
          >
            Start free trial
          </a>
          <a
            href="#"
            className="rounded-sm border border-border-strong px-6 py-3.5 text-center font-semibold hover:border-ink"
          >
            Book a demo
          </a>
        </div>

        <p className="mt-6 text-sm text-muted">Free for 30 days. No card needed.</p>
        {status && <div className="mt-8">{status}</div>}
      </div>

      <div className="sm:pl-10 lg:pl-0">
        <RackView />
      </div>
    </section>
  );
}
