import { Panel } from "@/components/Panel";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import type { THealthCheck } from "../system-health.types";

type TServiceListProps = {
  checks: THealthCheck[];
  isLoading: boolean;
  isFailed: boolean;
};

const serviceUses: Record<string, string> = {
  api: "Every screen reads and saves through it",
  database: "Where every company keeps its records",
  email: "Invites, orders, invoices and delivery codes",
  storage: "Pictures and files that people upload",
};

export function ServiceList(props: TServiceListProps) {
  const { checks, isLoading, isFailed } = props;
  const emptyText = isFailed ? "The services could not be checked." : "No services are listed.";
  return (
    <Panel className="border-0 p-5 shadow-card">
      <h2 className="mb-3.5 text-lg font-semibold">What each one does</h2>
      <CustomSuspense isLoading={isLoading} fallback={<Skeleton className="h-52" />}>
        <NoResultFoundWrapper
          data={checks}
          fallback={<p className="text-caption-sm text-muted">{emptyText}</p>}
        >
          <ul>
            {checks.map((check) => (
              <ServiceRow key={check.id} check={check} />
            ))}
          </ul>
        </NoResultFoundWrapper>
      </CustomSuspense>
    </Panel>
  );
}

function ServiceRow(props: { check: THealthCheck }) {
  const { check } = props;
  const isWorking = check.status === "OPERATIONAL";
  return (
    <li className="flex items-center justify-between gap-3 border-t border-hairline-soft py-4">
      <div className="min-w-0">
        <p className="text-body-sm font-semibold">{check.name}</p>
        <p className="text-caption-sm text-muted">{serviceUses[check.id]}</p>
      </div>
      <Badge
        className={cn(
          "py-0.5 text-micro font-semibold",
          isWorking ? "bg-success-soft text-success" : "bg-primary-soft text-primary-text",
        )}
      >
        {isWorking ? "Working" : "Not answering"}
      </Badge>
    </li>
  );
}
