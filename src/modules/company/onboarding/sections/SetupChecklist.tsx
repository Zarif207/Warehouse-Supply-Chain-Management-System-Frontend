"use client";

import { Check } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { ProgressBar } from "@/components/ProgressBar";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useWarehouses } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import { cn } from "@/lib/cn";
import type { TSetupStep } from "../services/setup-progress.service";

const rows: { step: TSetupStep; title: string; line: string; action: string; segment: string }[] = [
  {
    step: "warehouse",
    title: "Add your first warehouse",
    line: "Where your goods stand",
    action: "Add warehouse",
    segment: "onboarding",
  },
  {
    step: "team",
    title: "Invite your team",
    line: "A manager and warehouse staff",
    action: "Invite someone",
    segment: "employees",
  },
  {
    step: "supplier",
    title: "Add a supplier",
    line: "Who do you buy from?",
    action: "Add supplier",
    segment: "suppliers",
  },
  {
    step: "product",
    title: "Add your products",
    line: "Name, carton size and prices",
    action: "Add product",
    segment: "products",
  },
  {
    step: "shop",
    title: "Add a shop",
    line: "Who do you sell to?",
    action: "Add shop",
    segment: "customers",
  },
];

type TSetupChecklistProps = {
  base: string;
  done: Record<TSetupStep, boolean>;
  doneCount: number;
  total: number;
  isLoading: boolean;
};

// The five rows of screen 3.3. They stay skeletons until every count is there, so no tick jumps.
export function SetupChecklist(props: TSetupChecklistProps) {
  const { base, done, doneCount, total, isLoading } = props;
  const warehouses = useWarehouses(done.warehouse);
  const first = warehouses.data?.at(-1);
  const next = rows.find((row) => !done[row.step])?.step;

  return (
    <Panel className="flex flex-col px-4 py-6 sm:px-7">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
        <div className="flex flex-col gap-1">
          <h2 className="text-display-sm">Get ready for your first order</h2>
          <ShowIf condition={!isLoading}>
            <p className="text-body-sm text-muted">
              {doneCount} of {total} done
            </p>
          </ShowIf>
        </div>
        <ProgressBar
          value={doneCount}
          max={total}
          label="Setup steps done"
          className="h-2 w-full sm:w-52"
        />
      </div>

      {isLoading ? (
        <ul aria-busy="true" aria-label="Loading your steps">
          {rows.map((row) => (
            <li
              key={row.step}
              className="flex min-h-24 items-center gap-4 border-t border-hairline-soft"
            >
              <Skeleton className="size-9 rounded-full" />
              <Skeleton className="h-10 flex-1" />
            </li>
          ))}
        </ul>
      ) : (
        <ol>
          {rows.map((row, index) => {
            const isDone = done[row.step];
            const line =
              row.step === "warehouse" && isDone && first
                ? `${first.name}, ${first.shelvesTotal} shelves`
                : row.line;
            return (
              <li
                key={row.step}
                className="flex min-h-24 flex-col gap-3 border-t border-hairline-soft py-4 sm:flex-row sm:items-center sm:gap-4"
              >
                <div className="flex flex-1 items-center gap-4">
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-full text-label",
                      isDone && "bg-success-soft text-success",
                      row.step === next && "bg-primary text-on-primary",
                      !isDone && row.step !== next && "bg-surface-soft text-muted",
                    )}
                    aria-hidden="true"
                  >
                    {isDone ? <Check className="size-4" /> : index + 1}
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className={cn("text-title-md", isDone && "text-muted")}>{row.title}</span>
                    <span className="text-body-sm text-muted">{line}</span>
                  </span>
                </div>
                {isDone ? (
                  <p className="flex items-center gap-1.5 pl-13 text-label text-success sm:pl-0">
                    <Check className="size-4" aria-hidden="true" />
                    Done
                  </p>
                ) : (
                  <Button asChild size="sm" variant={row.step === next ? "primary" : "secondary"}>
                    <Link href={`${base}/${row.segment}`}>{row.action}</Link>
                  </Button>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </Panel>
  );
}
