"use client";

import { Reorder, useDragControls } from "framer-motion";
import { GripVertical } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { ProgressBar } from "@/components/ProgressBar";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { todayInDhaka } from "@/lib/formatDate";
import { usePickLines } from "../../picking/services/picking.service.hooks";
import { useArrivals } from "../../receiving/services/receiving.service.hooks";
import { useWorkspaceSession } from "../../workspace-shell/WorkspaceSessionProvider";
import {
  buildTaskGroups,
  taskColumns,
  type TTaskGroup,
  type TTaskItem,
  type TTaskKind,
} from "../task-groups";
import { useTasks } from "../services/tasks.service.hooks";
import { TaskArt } from "./TaskArt";

type TTasksSectionProps = { base: string };

export function TasksSection(props: TTasksSectionProps) {
  const { base } = props;
  const { activeCompany, membership, role } = useWorkspaceSession();
  const tasksQuery = useTasks();
  // Task rows still work when these optional detail reads fail; no made-up quantity is shown.
  const arrivals = useArrivals();
  const pickLines = usePickLines(null);
  const groups = tasksQuery.data
    ? buildTaskGroups(tasksQuery.data, {
        today: todayInDhaka(),
        arrivals: arrivals.data,
        pickLines: pickLines.data,
        memberId: role === "staff" ? membership.id : undefined,
      }).filter((group) => group.id !== "count" || group.items.length > 0)
    : [];
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <>
      <PageHeader
        title="My tasks"
        description={
          tasksQuery.isPending ? (
            <Skeleton className="h-5 w-20" />
          ) : tasksQuery.isError ? undefined : (
            `${total} open ${total === 1 ? "task" : "tasks"}`
          )
        }
      />
      {tasksQuery.isError ? (
        <ErrorState error={tasksQuery.error} onRetry={() => tasksQuery.refetch()} />
      ) : (
        <CustomSuspense isLoading={tasksQuery.isPending} fallback={<TasksSkeleton />}>
          <TaskBoard
            key={`${activeCompany.id}:${membership.id}`}
            groups={groups}
            base={base}
            deviceKey={`stockflow:task-order:${activeCompany.id}:${membership.id}`}
          />
        </CustomSuspense>
      )}
    </>
  );
}

type TSavedOrder = Partial<Record<TTaskKind, string[]>>;
type TTaskBoardProps = { groups: TTaskGroup[]; base: string; deviceKey: string };

function TaskBoard(props: TTaskBoardProps) {
  const { groups, base, deviceKey } = props;
  const [selected, setSelected] = useState<TTaskKind>("receive");
  const [savedOrder, setSavedOrder] = useState<TSavedOrder>(() => readOrder(deviceKey));
  const allDone = groups.every((group) => group.items.length === 0);

  const changeOrder = (kind: TTaskKind, order: string[]) => {
    const next = { ...savedOrder, [kind]: order };
    setSavedOrder(next);
    try {
      window.localStorage.setItem(deviceKey, JSON.stringify(next));
    } catch {
      // Reordering is still usable when browser storage is not available.
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {allDone ? (
        <Panel className="p-5">
          <p className="text-board">All done.</p>
        </Panel>
      ) : null}
      <Panel className="flex flex-wrap gap-2 p-3 lg:hidden">
        {groups.map((group) => (
          <BaseButton
            key={group.id}
            variant={selected === group.id ? "soft" : "secondary"}
            size="sm"
            aria-pressed={selected === group.id}
            className={cn(selected === group.id && "bg-primary-soft text-primary-text")}
            onClick={() => setSelected(group.id)}
          >
            {group.label} · {group.items.length}
          </BaseButton>
        ))}
      </Panel>
      <div
        className={cn(
          "grid items-start gap-4 lg:grid-cols-3",
          groups.length > 3 && "2xl:grid-cols-4",
        )}
      >
        {groups.map((group) => (
          <TaskColumn
            key={group.id}
            group={group}
            base={base}
            saved={savedOrder[group.id]}
            onReorder={(ids) => changeOrder(group.id, ids)}
            className={cn(selected !== group.id && "max-lg:hidden")}
          />
        ))}
      </div>
    </div>
  );
}

function readOrder(key: string): TSavedOrder {
  if (typeof window === "undefined") return {};
  try {
    const raw: unknown = JSON.parse(window.localStorage.getItem(key) ?? "{}");
    if (typeof raw !== "object" || !raw) return {};
    const result: TSavedOrder = {};
    for (const { id } of taskColumns) {
      const list: unknown = (raw as Record<string, unknown>)[id];
      if (Array.isArray(list) && list.every((value) => typeof value === "string"))
        result[id] = list;
    }
    return result;
  } catch {
    return {};
  }
}

type TTaskColumnProps = {
  group: TTaskGroup;
  base: string;
  saved: string[] | undefined;
  onReorder: (ids: string[]) => void;
  className?: string;
};

function TaskColumn(props: TTaskColumnProps) {
  const { group, base, saved, onReorder, className } = props;
  const byId = new Map(group.items.map((item) => [item.id, item]));
  const remembered = [...new Set(saved ?? [])].filter((id) => byId.has(id));
  const seen = new Set(remembered);
  const newItems = group.items.filter((item) => !seen.has(item.id));
  // Newly arrived late cards precede the saved order; other new cards join the end.
  const ids = [
    ...new Set([
      ...newItems.filter((item) => item.isLate).map((item) => item.id),
      ...remembered,
      ...newItems.filter((item) => !item.isLate).map((item) => item.id),
    ]),
  ];
  const move = (id: string, direction: number) => {
    const from = ids.indexOf(id);
    const to = from + direction;
    if (from < 0 || to < 0 || to >= ids.length) return;
    const next = [...ids];
    [next[from], next[to]] = [next[to], next[from]];
    onReorder(next);
  };

  return (
    <Panel className={cn("min-w-0 p-4", className)}>
      <header className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-board">{group.label}</h2>
          <p className="text-body-sm text-muted">{group.hint}</p>
        </div>
        <span className="rounded-full bg-primary-soft px-3 py-1 font-semibold text-primary-text">
          {ids.length}
        </span>
      </header>
      <SmoothResizeWrapper>
        <NoResultFoundWrapper
          data={ids}
          fallback={
            <p className="rounded-md bg-surface-soft p-4 text-body-sm text-muted">Nothing here.</p>
          }
        >
          <Reorder.Group
            axis="y"
            values={ids}
            onReorder={onReorder}
            className="flex flex-col gap-3"
          >
            {ids.map((id, index) => {
              const item = byId.get(id);
              return item ? (
                <TaskCard
                  key={id}
                  item={item}
                  base={base}
                  move={(direction) => move(id, direction)}
                  isFirst={index === 0}
                />
              ) : null;
            })}
          </Reorder.Group>
        </NoResultFoundWrapper>
      </SmoothResizeWrapper>
    </Panel>
  );
}

type TTaskCardProps = {
  item: TTaskItem;
  base: string;
  move: (direction: number) => void;
  // Only the first card of a column takes the pink button.
  isFirst: boolean;
};

function TaskCard(props: TTaskCardProps) {
  const { item, base, move, isFirst } = props;
  const controls = useDragControls();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelHold = () => {
    if (timer.current !== null) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  };
  useEffect(
    () => () => {
      if (timer.current !== null) clearTimeout(timer.current);
    },
    [],
  );

  const startDrag = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "touch") {
      controls.start(event);
      return;
    }
    cancelHold();
    const pointer = event.nativeEvent;
    timer.current = setTimeout(() => {
      timer.current = null;
      controls.start(pointer);
    }, 300);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    move(event.key === "ArrowUp" ? -1 : 1);
  };

  return (
    <Reorder.Item
      value={item.id}
      dragListener={false}
      dragControls={controls}
      className="relative rounded-md bg-canvas p-3 shadow-card"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <span
          className={cn(
            "rounded-full px-2.5 py-1 text-caption-sm font-medium",
            item.isLate ? "bg-primary-soft text-primary-text" : "bg-surface-strong text-ink",
          )}
        >
          {item.status}
        </span>
        <BaseButton
          variant="ghost"
          size="icon"
          className="touch-none cursor-grab active:cursor-grabbing"
          aria-label={`Reorder ${item.title} with Up and Down keys`}
          onPointerDown={startDrag}
          onPointerUp={cancelHold}
          onPointerLeave={cancelHold}
          onPointerCancel={cancelHold}
          onKeyDown={onKeyDown}
        >
          <GripVertical aria-hidden="true" />
        </BaseButton>
      </div>
      <div className="flex items-center gap-3">
        <TaskArt item={item} className="size-12" />
        <div className="min-w-0 flex-1">
          <h3 className="text-title-md break-words">{item.title}</h3>
          <p className="text-caption-sm text-muted">{item.meta}</p>
        </div>
      </div>
      <p className="mt-3 text-body-sm">{item.detail}</p>
      {item.progress ? (
        <div className="mt-3 flex flex-col gap-1">
          <p className="text-caption-sm text-muted">
            {item.progress.picked} of {item.progress.total} pieces picked
          </p>
          <ProgressBar
            label="Pieces picked"
            value={item.progress.picked}
            max={item.progress.total}
            tone="primary"
          />
        </div>
      ) : null}
      <BaseButton
        asChild
        size="sm"
        variant={isFirst ? "primary" : "secondary"}
        className="mt-4 w-full"
      >
        <Link href={`${base}/${item.segment}`}>{item.action}</Link>
      </BaseButton>
    </Reorder.Item>
  );
}

function TasksSkeleton() {
  return (
    <div className="grid gap-4 lg:grid-cols-3" aria-busy="true">
      {taskColumns.slice(0, 3).map((group) => (
        <Panel key={group.id} className="flex flex-col gap-3 p-4">
          <h2 className="text-board">{group.label}</h2>
          {[1, 2, 3].map((index) => (
            <Skeleton key={index} className="h-40 rounded-md" />
          ))}
        </Panel>
      ))}
    </div>
  );
}
