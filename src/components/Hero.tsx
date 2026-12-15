import { RackView } from "./RackView";

export function Hero({ status }: { status?: React.ReactNode }) {
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 pt-14 pb-24 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:min-h-[calc(100svh-4rem)] lg:py-20">
      <div>
        <h1 className="text-[2.6rem] leading-[1.02] font-extrabold tracking-tight [font-stretch:118%] sm:text-6xl lg:text-[4.1rem]">
          Know what&apos;s on every shelf.
        </h1>
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-steel">
          StockFlow tracks stock across all your warehouses, from purchase order to pick list, and
          reorders from your suppliers before a bin runs empty.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href="#"
            className="rounded-md bg-navy px-6 py-3.5 text-center font-semibold text-white hover:bg-navy/90"
          >
            Start free trial
          </a>
          <a
            href="#"
            className="rounded-md border border-navy/25 px-6 py-3.5 text-center font-semibold hover:border-navy"
          >
            Book a demo
          </a>
        </div>

        <p className="mt-6 text-sm text-steel">Free for 14 days. No card needed.</p>
        {status && <div className="mt-8">{status}</div>}
      </div>

      <div className="sm:pl-10 lg:pl-0">
        <RackView />
      </div>
    </section>
  );
}
