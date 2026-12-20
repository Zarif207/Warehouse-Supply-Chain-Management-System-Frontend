"use client";

import { BellOff } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { EmptyState } from "@/components/EmptyState";
import { Link } from "@/components/navigation/Link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import { setUrlParam } from "@/lib/urlFilters";
import { alertKindList, alertKinds, countByKind, sortByKind, toAlertKind } from "../alert-kinds";
import type { TAlert } from "../alerts.types";

type TAlertsSectionProps = {
  alerts: TAlert[];
  base: string;
};

export function AlertsSection(props: TAlertsSectionProps) {
  const { alerts, base } = props;
  const selected = toAlertKind(useSearchParams().get("kind"));
  const visible = sortByKind(alerts).filter(
    (alert) => selected === "all" || alert.kind === selected,
  );
  const filters = [
    { value: "all", label: "All", count: alerts.length },
    ...alertKindList.map((kind) => ({
      value: kind,
      label: alertKinds[kind].label,
      count: countByKind(alerts, kind),
    })),
  ];

  return (
    <div className="flex flex-col gap-4">
      <div role="group" aria-label="Filter alerts" className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            aria-pressed={filter.value === selected}
            onClick={() => setUrlParam("kind", filter.value, "all")}
            className={cn(
              "min-h-10 rounded-full border px-4 text-caption",
              filter.value === selected
                ? "border-ink bg-ink text-canvas"
                : "border-hairline bg-canvas text-ink hover:border-ink",
            )}
          >
            {filter.label} · {filter.count}
          </button>
        ))}
      </div>

      <Card>
        {visible.length === 0 ? (
          <EmptyState
            icon={BellOff}
            title={alerts.length === 0 ? "Nothing needs you right now" : "No alerts of this kind"}
            description="New alerts appear here as soon as something needs attention."
            action={
              selected !== "all" && (
                <Button variant="secondary" size="sm" onClick={() => setUrlParam("kind", "")}>
                  Show all alerts
                </Button>
              )
            }
          />
        ) : (
          <ul className="divide-y divide-hairline-soft">
            {visible.map((alert) => (
              <AlertRow key={alert.id} alert={alert} base={base} />
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

type TAlertRowProps = {
  alert: TAlert;
  base: string;
};

function AlertRow(props: TAlertRowProps) {
  const { alert, base } = props;
  const { label, icon: Icon } = alertKinds[alert.kind];

  return (
    <li className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:px-6">
      <span className="hidden size-10 shrink-0 items-center justify-center rounded-full bg-surface-strong sm:flex">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{label}</Badge>
          <span className="text-caption-sm text-muted">{alert.since}</span>
        </div>
        <p className="text-title-md">{alert.title}</p>
        <p className="text-body-sm text-muted">{alert.detail}</p>
      </div>
      <Button asChild variant="secondary" size="sm" className="w-fit">
        <Link
          href={`${base}/${alert.segment}`}
          prefetch={false}
          aria-label={`${alert.actionLabel}: ${alert.title}`}
        >
          {alert.actionLabel}
        </Link>
      </Button>
    </li>
  );
}
