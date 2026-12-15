import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { RackView } from "./RackView";

type THeroProps = {
  status?: React.ReactNode;
};

export function Hero(props: THeroProps) {
  const { status } = props;

  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 pt-14 pb-24 sm:px-6 lg:min-h-svh lg:grid-cols-2 lg:gap-16 lg:py-20">
      <div>
        <h1 className="text-display-xl sm:text-5xl lg:text-6xl">
          Know what&apos;s on every shelf.
        </h1>
        <p className="mt-6 max-w-xl text-body-md text-muted">
          StockFlow tracks stock across all your warehouses, from purchase order to pick list, and
          reorders from your suppliers before a bin runs empty.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/register-company">Start free trial</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/login">Book a demo</Link>
          </Button>
        </div>

        <p className="mt-6 text-body-sm text-muted">Free for 14 days. No card needed.</p>
        {status && <div className="mt-8">{status}</div>}
      </div>

      <div className="sm:pl-10 lg:pl-0">
        <RackView />
      </div>
    </section>
  );
}
