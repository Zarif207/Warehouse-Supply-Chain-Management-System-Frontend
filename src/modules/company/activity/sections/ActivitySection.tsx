"use client";

import { Download, History } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { EmptyState } from "@/components/EmptyState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { useVisibleCount } from "@/hooks/useVisibleCount";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import {
  activityDays,
  filterActivity,
  getUniqueValues,
  getWarehouseLabel,
  toActivityCsv,
  toActivityDay,
} from "../activity-filter";
import type { TActivityEntry } from "../activity.types";
import { ActivityTable } from "./ActivityTable";

type TActivitySectionProps = {
  entries: TActivityEntry[];
  today: string;
};

export function ActivitySection(props: TActivitySectionProps) {
  const { entries, today } = props;
  const searchParams = useSearchParams();
  const { count, showMore } = useVisibleCount(searchParams.toString());

  const search = searchParams.get("q") ?? "";
  const warehouse = searchParams.get("warehouse") ?? "";
  const person = searchParams.get("person") ?? "";
  const day = toActivityDay(searchParams.get("day"));

  const filtered = filterActivity(entries, { search, warehouse, person, day }, today);
  const visible = filtered.slice(0, count);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Activity"
        description="Who changed what, and when. The owner sees the whole company; managers see their own warehouses. Nothing here can be edited or deleted."
        actions={
          <Button
            variant="secondary"
            size="sm"
            disabled={filtered.length === 0}
            onClick={() => downloadCsv(toActivityCsv(filtered), `activity-${today}.csv`)}
          >
            <Download aria-hidden="true" />
            Download CSV
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="flex flex-col gap-1">
          <Label htmlFor="activity-search">Search</Label>
          <Input
            id="activity-search"
            type="search"
            placeholder="Order, batch, product or person"
            value={search}
            onChange={(event) => setUrlParam("q", event.target.value)}
          />
        </div>
        <FilterSelect
          id="activity-warehouse"
          label="Warehouse"
          allLabel="All warehouses"
          value={warehouse}
          options={getUniqueValues(entries.map(getWarehouseLabel))}
          onChange={(value) => setUrlParam("warehouse", value)}
        />
        <FilterSelect
          id="activity-person"
          label="Person"
          allLabel="Everyone"
          value={person}
          options={getUniqueValues(entries.map((entry) => entry.personName))}
          onChange={(value) => setUrlParam("person", value)}
        />
        <div className="flex flex-col gap-1">
          <Label htmlFor="activity-day">Day</Label>
          <Select
            id="activity-day"
            value={day}
            onChange={(event) => setUrlParam("day", event.target.value, "today")}
          >
            {activityDays.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <Card>
        {filtered.length === 0 ? (
          <EmptyState
            icon={History}
            title="No changes found"
            description="Try another day, person or warehouse."
            action={
              <Button variant="secondary" size="sm" onClick={clearUrlParams}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <>
            <ActivityTable entries={visible} showDate={day === "week"} />
            <InfiniteScrollFooter
              shown={visible.length}
              total={filtered.length}
              onLoadMore={showMore}
            />
          </>
        )}
      </Card>
      <p className="text-body-sm text-muted" role="status">
        {filtered.length} {filtered.length === 1 ? "change" : "changes"} · Bangladesh time
      </p>
    </div>
  );
}

type TFilterSelectProps = {
  id: string;
  label: string;
  allLabel: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

function FilterSelect(props: TFilterSelectProps) {
  const { id, label, allLabel, value, options, onChange } = props;

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={id}>{label}</Label>
      <Select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">{allLabel}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </Select>
    </div>
  );
}

function downloadCsv(csv: string, fileName: string) {
  // The byte order mark makes Excel read the file as UTF-8, so Bangla names stay readable.
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}
