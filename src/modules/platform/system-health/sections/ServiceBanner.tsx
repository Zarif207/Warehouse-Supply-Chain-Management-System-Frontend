import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { formatClock } from "@/lib/formatDate";
import type { THealthCheck } from "../system-health.types";
import { ServiceArt } from "./ServiceArt";

type TServiceBannerProps = {
  checks: THealthCheck[];
  isChecking: boolean;
  onCheck: () => void;
};

const listNames = new Intl.ListFormat("en-GB", { type: "conjunction" });

export function ServiceBanner(props: TServiceBannerProps) {
  const { checks, isChecking, onCheck } = props;
  const failing = checks.filter((check) => check.status !== "OPERATIONAL").map(({ name }) => name);
  const answering = checks.length - failing.length;
  const lastCheck = checks
    .map((check) => check.checkedAt)
    .toSorted()
    .at(-1);
  const heading = failing.length
    ? `${listNames.format(failing)} ${failing.length === 1 ? "is" : "are"} not answering`
    : "StockFlow works";

  return (
    <section className="overflow-hidden rounded-md bg-primary text-on-primary">
      <div className="relative px-4 pt-5.5 sm:px-8">
        <BaseButton
          size="sm"
          variant="secondary"
          className="absolute top-4 right-4 border-0 sm:right-8"
          isLoading={isChecking}
          onClick={onCheck}
        >
          Check again
        </BaseButton>
        <h2 className="text-body-sm font-semibold">{heading}</h2>
        <p className="mt-1.5">
          <span className="text-5xl leading-none font-bold tabular-nums">{answering}</span>{" "}
          <strong className="text-lg font-semibold">of {checks.length} services answering</strong>
        </p>
        {lastCheck ? <p className="text-caption-sm">Checked at {formatClock(lastCheck)}</p> : null}
        <ul className="mt-2.5 grid auto-cols-fr grid-flow-col justify-items-center gap-2 pb-2.5">
          {checks.map((check) => (
            <li key={check.id} className="flex min-w-0 flex-col items-center gap-1.5 text-center">
              <ServiceArt id={check.id} />
              <span className="text-body-sm font-semibold">{check.name}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="road h-6" aria-hidden="true" />
    </section>
  );
}
