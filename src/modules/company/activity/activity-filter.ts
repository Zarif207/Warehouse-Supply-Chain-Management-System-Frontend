import type { TActivityDay, TActivityEntry, TActivityFilters } from "./activity.types";

export const companyWideLabel = "Whole company";

export const activityDays: { value: TActivityDay; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "yesterday", label: "Yesterday" },
  { value: "week", label: "Last 7 days" },
];

export function toActivityDay(raw: string | null): TActivityDay {
  return activityDays.find((day) => day.value === raw)?.value ?? "today";
}

// Newest first. `today` is an ISO date.
export function filterActivity(
  entries: TActivityEntry[],
  filters: TActivityFilters,
  today: string,
) {
  const search = filters.search.trim().toLowerCase();
  return entries
    .filter((entry) => {
      if (!isInDay(entry.at, filters.day, today)) return false;
      if (filters.person && !filters.person.split("|").includes(entry.personName)) return false;
      if (filters.category && !filters.category.split("|").includes(entry.category ?? ""))
        return false;
      if (filters.warehouse && getWarehouseLabel(entry) !== filters.warehouse) return false;
      const text = `${entry.personName} ${entry.action} ${entry.detail}`.toLowerCase();
      return text.includes(search);
    })
    .toSorted((a, b) => b.at.localeCompare(a.at));
}

export function getWarehouseLabel(entry: TActivityEntry) {
  return entry.warehouseName || companyWideLabel;
}

// Every value that appears in the entries once, in alphabetical order.
export function getUniqueValues(values: string[]) {
  return [...new Set(values)].toSorted((a, b) => a.localeCompare(b));
}

export function toActivityCsv(entries: TActivityEntry[]) {
  const rows = [
    ["Date", "Time", "Who", "Role", "What changed", "Details", "Warehouse"],
    ...entries.map((entry) => [
      entry.at.slice(0, 10),
      entry.at.slice(11),
      entry.personName,
      entry.personRole,
      entry.action,
      entry.detail,
      getWarehouseLabel(entry),
    ]),
  ];
  return rows.map((row) => row.map(toCsvCell).join(",")).join("\r\n");
}

// A spreadsheet runs a cell that starts with one of these signs as a formula, so the text gets a
// leading apostrophe. Names and reasons are typed by users and cannot be trusted.
function toCsvCell(value: string) {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replaceAll('"', '""')}"`;
}

function isInDay(at: string, day: TActivityDay, today: string) {
  const date = at.slice(0, 10);
  if (day === "today") return date === today;
  if (day === "yesterday") return date === addDays(today, -1);
  return date >= addDays(today, -6) && date <= today;
}

function addDays(isoDate: string, days: number) {
  const date = new Date(isoDate);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}
