"use client";

import { PackageCheck, ScanBarcode } from "lucide-react";
import { Suspense, use, useState } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { useListParams } from "@/components/data-table/useListParams";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { todayInDhaka } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { ProductMark } from "../sections/ProductMark";
import { isExpired } from "./putaway-calc";
import type { TPutawayTask } from "./putaway.types";
import { FindProductDrawer } from "./sections/FindProductDrawer";
import { PutAwayDrawer } from "./sections/PutAwayDrawer";
import { usePutawayTasks } from "./services/putaway.service.hooks";

type TPutawayHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function PutawayHomeLayout(props: TPutawayHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<CardsSkeleton />}>
        <PutawayContent params={params} />
      </Suspense>
    </PageBody>
  );
}

type TOpenTask = { task: TPutawayTask; scannedCode: string; run: number };

function PutawayContent(props: TPutawayHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  // Set by the receipt page: that product comes first.
  const { values } = useListParams(["product"]);
  const query = usePutawayTasks();
  // Kept here so a reload of the list never removes the open drawer.
  const [opened, setOpened] = useState<TOpenTask | null>(null);
  const [isPutting, setPutting] = useState(false);
  const [isFinding, setFinding] = useState(false);
  const base = `/workspace/${companySlug}`;
  const today = todayInDhaka();

  const tasks = (query.data ?? []).toSorted(
    (a, b) => Number(b.product.id === values.product) - Number(a.product.id === values.product),
  );
  const pieces = tasks.reduce((sum, task) => sum + task.onHand, 0);
  const hasManyWarehouses = new Set(tasks.map((task) => task.warehouse.id)).size > 1;
  const error = query.isError && !query.data ? query.error : null;

  let waiting = query.isPending ? <Skeleton className="h-4 w-32" /> : undefined;
  if (query.data) waiting = <span>{formatCount(pieces)} pieces waiting</span>;

  const putAway = (task: TPutawayTask, scannedCode = "") => {
    setOpened((current) => ({ task, scannedCode, run: (current?.run ?? 0) + 1 }));
    setPutting(true);
  };

  return (
    <>
      <PageHeader title="Put on shelf" description={waiting} />
      {error ? (
        <Panel>
          {isApiError(error) && error.kind === "forbidden" ? (
            <AccessDenied backHref={`${base}/dashboard`} />
          ) : (
            <ErrorState error={error} onRetry={() => query.refetch()} />
          )}
        </Panel>
      ) : (
        <CustomSuspense isLoading={query.isPending} fallback={<CardsSkeleton />}>
          <NoResultFoundWrapper
            data={tasks}
            fallback={
              <Panel>
                <EmptyState
                  icon={PackageCheck}
                  title="The receiving area is empty."
                  description="Pieces show here when a delivery has been counted."
                  action={
                    <BaseButton variant="secondary" asChild>
                      <Link href={`${base}/receiving`}>See arrivals</Link>
                    </BaseButton>
                  }
                />
              </Panel>
            }
          >
            <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {tasks.map((task, index) => {
                const expired = isExpired(task, today);
                return (
                  <li key={task.stockBalanceId} className="flex">
                    <Panel className="flex w-full flex-col overflow-hidden">
                      <p
                        className={cn(
                          "flex h-28 items-center justify-center px-4 text-center text-4xl font-bold break-all",
                          index === 0 ? "bg-primary text-on-primary" : "bg-ink text-canvas",
                        )}
                      >
                        {expired ? "Expired" : (task.suggestedShelf?.code ?? "New shelf")}
                      </p>
                      <div className="flex flex-1 flex-col gap-4 p-4">
                        <div className="flex items-center gap-3">
                          <ProductMark name={task.product.name} />
                          <div className="flex min-w-0 flex-col">
                            <p className="text-title-sm break-words">{task.product.name}</p>
                            <p className="text-body-sm text-muted">
                              {task.batch?.batchNumber ?? task.product.sku}
                              {hasManyWarehouses ? `, ${task.warehouse.name}` : ""}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-body-sm text-muted">
                            <strong className="text-display-xl text-ink tabular-nums">
                              {formatCount(task.onHand)}
                            </strong>{" "}
                            pieces
                          </p>
                          <BaseButton
                            variant={index === 0 ? "primary" : "secondary"}
                            onClick={() => putAway(task)}
                          >
                            Put away
                          </BaseButton>
                        </div>
                      </div>
                    </Panel>
                  </li>
                );
              })}
              <li className="flex">
                <div className="flex w-full flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-border-strong bg-canvas p-6 text-center">
                  <ScanBarcode className="size-8 text-muted" aria-hidden="true" />
                  <p className="text-title-md">Scan a product</p>
                  <p className="text-body-sm text-muted">StockFlow shows the shelf for it</p>
                  <BaseButton variant="secondary" onClick={() => setFinding(true)}>
                    Scan
                  </BaseButton>
                </div>
              </li>
            </ul>
          </NoResultFoundWrapper>
        </CustomSuspense>
      )}
      <FindProductDrawer
        isOpen={isFinding}
        onClose={() => setFinding(false)}
        tasks={tasks}
        onFound={(task, code) => {
          setFinding(false);
          putAway(task, code);
        }}
      />
      {opened ? (
        <PutAwayDrawer
          key={opened.run}
          task={opened.task}
          scannedCode={opened.scannedCode}
          isOpen={isPutting}
          onClose={() => setPutting(false)}
        />
      ) : null}
    </>
  );
}

function CardsSkeleton() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" aria-busy="true">
      {[0, 1, 2].map((card) => (
        <Skeleton key={card} className="h-64 w-full rounded-md" />
      ))}
    </div>
  );
}
