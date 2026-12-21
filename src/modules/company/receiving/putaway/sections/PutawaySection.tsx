"use client";

import { PackageCheck, SearchX } from "lucide-react";
import { useParams, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { formatCount } from "@/lib/formatNumber";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TPutawayInput, TPutawayRecord, TPutawayTask } from "../putaway.types";
import { useCreatePutaway, usePutawayTasks } from "../services/putaway.service.hooks";
import { PutawayHistory } from "./PutawayHistory";
import { PutawayTaskCard } from "./PutawayTaskCard";

export function PutawaySection() {
  const searchParams = useSearchParams();
  const { companySlug } = useParams<{ companySlug: string }>();
  const { userName } = useWorkspaceSession();
  const tasksQuery = usePutawayTasks();
  const createPutaway = useCreatePutaway();
  const [records, setRecords] = useState<TPutawayRecord[]>([]);
  const [today] = useState(() => new Date().toISOString().slice(0, 10));

  const tasks = tasksQuery.data ?? [];
  const warehouseId = searchParams.get("warehouse") ?? "all";
  const warehouses = [...new Map(tasks.map((task) => [task.warehouse.id, task.warehouse.name]))];
  const visible = tasks.filter(
    (task) => warehouseId === "all" || task.warehouse.id === warehouseId,
  );
  const waiting = visible.reduce((sum, task) => sum + task.onHand, 0);

  const handlePutAway = (task: TPutawayTask, input: TPutawayInput) => {
    createPutaway.mutate(
      [{ stockBalanceId: task.stockBalanceId, shelfId: input.shelfId, quantity: input.quantity }],
      {
        onSuccess: () => {
          setRecords((current) => [
            {
              id: `${task.stockBalanceId}-${current.length}`,
              productName: task.product.name,
              quantity: input.quantity,
              shelfCode: input.shelfCode,
              isQuarantine: input.isQuarantine,
              by: userName,
            },
            ...current,
          ]);
          toast.success(input.isQuarantine ? "Moved to quarantine" : "Put away", {
            description: `${formatCount(input.quantity)} × ${task.product.name} → ${input.shelfCode}`,
          });
        },
        onError: (error) => toast.error(error.message),
      },
    );
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="sm:w-64">
          <Select
            aria-label="Filter by warehouse"
            value={warehouseId}
            onChange={(event) => setUrlParam("warehouse", event.target.value, "all")}
          >
            <option value="all">All warehouses</option>
            {warehouses.map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </Select>
        </div>
        <p className="text-body-sm text-muted" aria-live="polite">
          {visible.length} lines · {formatCount(waiting)} pieces waiting at the dock
        </p>
      </div>

      {tasksQuery.isPending && <Skeleton className="h-64 w-full" aria-busy="true" />}
      {tasksQuery.isError &&
        (isApiError(tasksQuery.error) && tasksQuery.error.kind === "forbidden" ? (
          <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />
        ) : (
          <ErrorState message={tasksQuery.error.message} onRetry={() => tasksQuery.refetch()} />
        ))}
      {tasksQuery.isSuccess && visible.length === 0 && (
        <div className="rounded-md border border-hairline bg-canvas">
          {tasks.length === 0 ? (
            <EmptyState
              icon={PackageCheck}
              title="Everything is on a shelf"
              description="Goods wait here after a quality check until staff put them away."
              action={
                <Button variant="secondary" size="sm" asChild>
                  <Link href={`/workspace/${companySlug}/receiving`}>Back to receiving</Link>
                </Button>
              }
            />
          ) : (
            <EmptyState
              icon={SearchX}
              title="Nothing waits in this warehouse"
              description="Try another warehouse."
              action={
                <Button variant="secondary" size="sm" onClick={clearUrlParams}>
                  Clear filters
                </Button>
              }
            />
          )}
        </div>
      )}
      {tasksQuery.isSuccess && visible.length > 0 && (
        <ul className="flex flex-col gap-4">
          {visible.map((task) => (
            <li key={task.stockBalanceId}>
              <PutawayTaskCard
                key={`${task.stockBalanceId}-${task.onHand}`}
                task={task}
                today={today}
                saving={createPutaway.isPending}
                onPutAway={handlePutAway}
              />
            </li>
          ))}
        </ul>
      )}

      <PutawayHistory records={records} />
    </div>
  );
}
