import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { RackView } from "./RackView";

type THeroProps = {
  trialDays: number;
};

export function Hero(props: THeroProps) {
  const { trialDays } = props;

  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-24">
      <div>
        <h1 className="text-display-xl sm:text-5xl lg:text-6xl">
          Know what&apos;s on every shelf.
        </h1>
        <p className="mt-6 max-w-xl text-body-md text-muted">
          StockFlow tracks stock across all your warehouses, from purchase order to delivery, and
          shows you what to reorder before a shelf runs empty.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/register-company">Start free trial</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/pricing">See pricing</Link>
          </Button>
        </div>

        <p className="mt-6 text-body-sm text-muted">Free for {trialDays} days.</p>
      </div>

      <div className="sm:pl-10 lg:pl-0">
        <RackView />
      </div>
    </section>
  );
}
