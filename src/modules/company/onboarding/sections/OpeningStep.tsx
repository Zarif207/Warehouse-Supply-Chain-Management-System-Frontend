import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";

type TOpeningStepProps = {
  base: string;
  // Goods need a shelf, so they cannot be entered before a warehouse exists.
  hasWarehouse: boolean;
  onBack: () => void;
};

export function OpeningStep(props: TOpeningStepProps) {
  const { base, hasWarehouse, onBack } = props;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-display-md">Enter what you already have</h1>
        <p className="text-body-sm text-muted">
          Add the goods on your shelves, the money shops owe you and the money you owe suppliers.
          They are saved as &quot;Opening&quot;, so they never mix with new purchases and sales.
        </p>
      </div>
      {!hasWarehouse && (
        <p className="rounded-sm bg-surface-soft p-4 text-body-sm">
          You skipped the warehouse. Goods need a shelf, so go back and add it first. You can
          already enter what shops owe you.
        </p>
      )}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
        <Button variant="secondary" onClick={onBack}>
          Back
        </Button>
        <Button asChild variant="tertiary" className="sm:ml-auto">
          <Link href={`${base}/dashboard`} prefetch={false}>
            Do it later
          </Link>
        </Button>
        <Button asChild>
          <Link href={`${base}/opening-balances`} prefetch={false}>
            Enter opening stock
          </Link>
        </Button>
      </div>
    </div>
  );
}
