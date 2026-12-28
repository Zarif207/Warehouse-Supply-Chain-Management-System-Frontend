"use client";

import { PackageCheck } from "lucide-react";
import { Suspense, use, useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Skeleton } from "@/components/ui/skeleton";
import { countOf, orderChoices, type TPickChoice } from "./picking-progress";
import type { TPickLine } from "./picking.types";
import { LoadFailed } from "./sections/LoadFailed";
import { NextPickCard } from "./sections/NextPickCard";
import { OtherPicks } from "./sections/OtherPicks";
import { PickListPrint } from "./sections/PickListPrint";
import { useOpenPick } from "./sections/useOpenPick";
import { usePickLines, usePickTasks } from "./services/picking.service.hooks";

type TPickingHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function PickingHomeLayout(props: TPickingHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<PickingSkeleton />}>
        <PickingContent params={params} />
      </Suspense>
    </PageBody>
  );
}

// Owner, manager and staff all pick, so there is no role check here.
function PickingContent(props: TPickingHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const tasks = usePickTasks();
  const lines = usePickLines(null);
  const waiting = (tasks.data ?? []).filter(
    (task) => task.status === "CONFIRMED" || task.status === "PICKING",
  );
  const choices = orderChoices(waiting, lines.data ?? []);
  const error = tasks.error ?? lines.error;
  const isLoading = tasks.isPending || lines.isPending;
  const pieces = waiting.reduce((sum, task) => sum + task.pieces, 0);

  return (
    <>
      <PageHeader
        title="Pick and pack"
        description={
          isLoading ? (
            <Skeleton className="h-5 w-40" />
          ) : error ? (
            "Orders to pick"
          ) : (
            `${countOf(waiting.length, "order")}, ${countOf(pieces, "piece")}`
          )
        }
      />
      {error ? (
        <LoadFailed
          error={error}
          companySlug={companySlug}
          onRetry={() => {
            void tasks.refetch();
            void lines.refetch();
          }}
        />
      ) : (
        <CustomSuspense isLoading={isLoading} fallback={<PickingSkeleton />}>
          <NoResultFoundWrapper
            data={choices}
            fallback={
              <Panel>
                <EmptyState
                  icon={PackageCheck}
                  title="Nothing to pick."
                  description="New orders appear when a manager confirms them."
                />
              </Panel>
            }
          >
            <Choices choices={choices} lines={lines.data ?? []} companySlug={companySlug} />
          </NoResultFoundWrapper>
        </CustomSuspense>
      )}
    </>
  );
}

function Choices(props: { choices: TPickChoice[]; lines: TPickLine[]; companySlug: string }) {
  const { choices, lines, companySlug } = props;
  const opener = useOpenPick(companySlug);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = choices.find((choice) => choice.task.id === selectedId) ?? choices[0];
  if (!selected) return null;
  return (
    <div className="grid gap-4 lg:grid-cols-4">
      <OtherPicks
        choices={choices}
        lines={lines}
        selectedId={selected.task.id}
        onChoose={setSelectedId}
      />
      <div className="flex min-w-0 flex-col lg:col-span-3">
        <NextPickCard
          choice={selected}
          lines={lines.filter((line) => line.salesOrder.id === selected.task.id)}
          isStarting={opener.startingId === selected.task.id}
          intent={opener.intent(selected.task)}
          onOpen={() => opener.open(selected.task)}
        />
      </div>
      <PickListPrint choice={selected} lines={lines} />
    </div>
  );
}

function PickingSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-hidden="true">
      <Skeleton className="h-72 w-full rounded-md" />
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        <Skeleton className="h-24 rounded-md" />
        <Skeleton className="h-24 rounded-md" />
        <Skeleton className="h-24 rounded-md" />
      </div>
    </div>
  );
}
