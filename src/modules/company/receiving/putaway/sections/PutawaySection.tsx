"use client";

import { PackageCheck, SearchX } from "lucide-react";
import { useParams, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/EmptyState";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { formatCount } from "@/lib/formatNumber";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { quarantineBin } from "../putaway.demo";
import type { TPutawayDraft, TPutawayRecord, TPutawayTask } from "../putaway.types";
import { PutawayHistory } from "./PutawayHistory";
import { PutawayTaskCard } from "./PutawayTaskCard";

type TPutawaySectionProps = {
  initialTasks: TPutawayTask[];
  today: string;
  userName: string;
};

export function PutawaySection(props: TPutawaySectionProps) {
  const { initialTasks, today, userName } = props;
  const searchParams = useSearchParams();
  const { companySlug } = useParams<{ companySlug: string }>();
  const [tasks, setTasks] = useState(initialTasks);
  const [records, setRecords] = useState<TPutawayRecord[]>([]);

  const warehouse = searchParams.get("warehouse") ?? "all";
  const warehouses = [...new Set(initialTasks.map((task) => task.warehouseName))];
  const visible = tasks.filter((task) => warehouse === "all" || task.warehouseName === warehouse);
  const waiting = visible.reduce((sum, task) => sum + task.quantity, 0);

  const handlePutAway = (task: TPutawayTask, draft: TPutawayDraft) => {
    const quantity = Number(draft.quantity);
    const isQuarantine = draft.place === quarantineBin;
    setTasks((current) =>
      current
        .map((item) =>
          item.id === task.id ? { ...item, quantity: item.quantity - quantity } : item,
        )
        .filter((item) => item.quantity > 0),
    );
    setRecords((current) => [
      {
        id: `r-${current.length + 1}`,
        receiptNumber: task.receiptNumber,
        productName: task.productName,
        quantity,
        place: draft.place,
        isQuarantine,
        by: userName,
        at: "Just now",
      },
      ...current,
    ]);
    toast.success(isQuarantine ? "Moved to quarantine" : "Put away", {
      description: `${formatCount(quantity)} × ${task.productName} → ${draft.place}`,
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="sm:w-64">
          <Select
            aria-label="Filter by warehouse"
            value={warehouse}
            onChange={(event) => setUrlParam("warehouse", event.target.value, "all")}
          >
            <option value="all">All warehouses</option>
            {warehouses.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Select>
        </div>
        <p className="text-body-sm text-muted" aria-live="polite">
          {visible.length} lines · {formatCount(waiting)} pieces waiting at the dock
        </p>
      </div>

      {visible.length === 0 ? (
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
      ) : (
        <ul className="flex flex-col gap-4">
          {visible.map((task) => (
            <li key={task.id}>
              <PutawayTaskCard
                key={`${task.id}-${task.quantity}`}
                task={task}
                today={today}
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
