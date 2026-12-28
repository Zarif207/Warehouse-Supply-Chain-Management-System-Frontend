"use client";

import { Download, Filter, History } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { env } from "@/configs/env_config";
import { Drawer } from "@/components/reusable-components/overlays/drawer/Drawer";
import { Link } from "@/components/navigation/Link";
import { formatDate } from "@/lib/formatDate";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { PageHeader } from "@/components/PageHeader";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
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

type TActivitySectionProps = {
  entries: TActivityEntry[];
  today: string;
  base: string;
};

export function ActivitySection(props: TActivitySectionProps) {
  const { entries, today, base } = props;
  const [filtersOpen, setFiltersOpen] = useState(false);
  const searchParams = useSearchParams();
  const { count, showMore } = useVisibleCount(searchParams.toString());

  const search = searchParams.get("q") ?? "";
  const warehouse = searchParams.get("warehouse") ?? "";
  const person = searchParams.get("person") ?? "";
  const category = searchParams.get("category") ?? "";
  const day = toActivityDay(searchParams.get("day"));

  const filtered = filterActivity(entries, { search, warehouse, person, category, day }, today);
  const visible = filtered.slice(0, count);

  const filterFields = (suffix: string) => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Label htmlFor={`activity-search-${suffix}`}>Search</Label>
        <Input
          id={`activity-search-${suffix}`}
          type="search"
          placeholder="Order, batch, product or person"
          value={search}
          onChange={(event) => setUrlParam("q", event.target.value)}
        />
      </div>
      <FilterSelect
        id={`activity-warehouse-${suffix}`}
        label="Warehouse"
        allLabel="All warehouses"
        value={warehouse}
        options={getUniqueValues(entries.map(getWarehouseLabel))}
        onChange={(value) => setUrlParam("warehouse", value)}
      />
      <FilterChecks
        label="People"
        value={person}
        options={getUniqueValues(entries.map((entry) => entry.personName))}
        onChange={(value) => setUrlParam("person", value)}
      />
      <FilterChecks
        label="What"
        value={category}
        options={[
          "Buying",
          "Selling",
          "Stock",
          "Money",
          "People and access",
          ...getUniqueValues(
            entries.flatMap((entry) => (entry.category === "Other" ? [entry.category] : [])),
          ),
        ]}
        onChange={(value) => setUrlParam("category", value)}
      />
      <div className="flex flex-col gap-1">
        <Label htmlFor={`activity-day-${suffix}`}>Day</Label>
        <Select
          id={`activity-day-${suffix}`}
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
  );

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Activity"
        description={
          env.apiMocks
            ? "Sample data · a read-only history of who changed what, and when."
            : "A read-only history of who changed what, and when."
        }
        actions={
          <BaseButton
            variant="secondary"
            size="sm"
            disabled={filtered.length === 0}
            onClick={() => downloadCsv(toActivityCsv(filtered), `activity-${today}.csv`)}
          >
            <Download aria-hidden="true" />
            Download CSV
          </BaseButton>
        }
      />

      <div className="lg:hidden">
        <BaseButton variant="secondary" size="sm" onClick={() => setFiltersOpen(true)}>
          <Filter /> Filters
        </BaseButton>
      </div>
      <div className="grid items-start gap-5 lg:grid-cols-3">
        <Card className="overflow-hidden lg:col-span-2">
          <NoResultFoundWrapper
            data={filtered}
            icon={History}
            title="No changes found"
            description="Try another day, person or warehouse."
            action={
              <BaseButton variant="secondary" size="sm" onClick={clearUrlParams}>
                Clear filters
              </BaseButton>
            }
          >
            {getUniqueValues(visible.map((entry) => entry.at.slice(0, 10)))
              .reverse()
              .map((date) => (
                <section key={date}>
                  <h2 className="bg-surface-soft px-5 py-3 text-title-sm">
                    {date === today ? "Today" : formatDate(date)}
                  </h2>
                  <ul className="divide-y divide-hairline">
                    {visible
                      .filter((entry) => entry.at.startsWith(date))
                      .map((entry) => (
                        <li key={entry.id} className="flex items-start gap-3 p-5">
                          <div className="grid size-10 shrink-0 place-items-center rounded-full bg-primary-soft font-semibold text-primary">
                            {entry.personName.slice(0, 2).toUpperCase()}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-body-md">
                              <strong>{entry.personName}</strong>{" "}
                              {entry.action.charAt(0).toLowerCase() + entry.action.slice(1)}
                            </p>
                            <p className="mt-1 text-body-sm text-muted">
                              {entry.personRole} · {getWarehouseLabel(entry)}
                              <time className="block sm:hidden">{entry.at.slice(11)}</time>
                            </p>
                            {entry.href ? (
                              <Link
                                className="text-body-sm text-primary underline"
                                href={`${base}/${entry.href}`}
                              >
                                View record
                              </Link>
                            ) : null}
                          </div>
                          <time className="hidden shrink-0 text-caption-sm text-muted sm:block">
                            {entry.at.slice(11)}
                          </time>
                        </li>
                      ))}
                  </ul>
                </section>
              ))}
            <InfiniteScrollFooter
              shown={visible.length}
              total={filtered.length}
              onLoadMore={showMore}
            />
          </NoResultFoundWrapper>
          <p
            className="border-t border-hairline-soft px-5 py-3 text-body-sm text-muted"
            role="status"
          >
            {filtered.length} {filtered.length === 1 ? "change" : "changes"} · Bangladesh time
          </p>
        </Card>
        <Card className="hidden gap-4 p-5 lg:flex lg:flex-col">
          <h2 className="text-title-md">Filters</h2>
          {filterFields("desktop")}
        </Card>
      </div>
      <Drawer open={filtersOpen} onOpenChange={setFiltersOpen} initialPageId="filters">
        <Drawer.Page id="filters" title="Filter activity">
          <Drawer.Body>{filterFields("mobile")}</Drawer.Body>
          <Drawer.Footer>
            <BaseButton onClick={() => setFiltersOpen(false)}>Show activity</BaseButton>
          </Drawer.Footer>
        </Drawer.Page>
      </Drawer>
    </div>
  );
}

type TFilterChecksProps = {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

function FilterChecks(props: TFilterChecksProps) {
  const { label, value, options, onChange } = props;
  const selected = value ? value.split("|") : [];
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-title-sm">{label}</legend>
      <div className="flex max-h-44 flex-col gap-2 overflow-y-auto">
        {options.map((option) => (
          <label key={option} className="flex items-center gap-2 text-body-sm">
            <Checkbox
              checked={selected.includes(option)}
              onChange={(event) =>
                onChange(
                  (event.target.checked
                    ? [...selected, option]
                    : selected.filter((item) => item !== option)
                  ).join("|"),
                )
              }
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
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
