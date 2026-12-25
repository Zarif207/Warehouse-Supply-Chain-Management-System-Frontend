import { useState } from "react";
import { orders, type TOrder, type TOrderStatus } from "./orders.data";

const PAGE_SIZE = 8;
export type TSortKey = "id" | "supplier" | "arrives" | "total";
export type TSort = { key: TSortKey; isDescending: boolean };

// Search, filter, sort, pages and the selection of the example table.
export function useOrders() {
  const [search, setSearch] = useState("");
  const [statuses, setStatuses] = useState<TOrderStatus[]>([]);
  const [sort, setSort] = useState<TSort>({ key: "id", isDescending: true });
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);

  const term = search.trim().toLowerCase();
  const matching = orders
    .filter((order) => `${order.id} ${order.supplier}`.toLowerCase().includes(term))
    .filter((order) => statuses.length === 0 || statuses.includes(order.status))
    .toSorted((a, b) => compare(a, b, sort));
  const rows = matching.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // A new question starts on page one, and never keeps rows selected that are out of sight.
  const restart = () => {
    setPage(1);
    setSelected([]);
  };

  return {
    rows,
    total: matching.length,
    pageSize: PAGE_SIZE,
    page,
    setPage: (next: number) => {
      setPage(next);
      setSelected([]);
    },
    search,
    setSearch: (next: string) => {
      setSearch(next);
      restart();
    },
    statuses,
    toggleStatus: (status: TOrderStatus) => {
      setStatuses((current) => toggle(current, status));
      restart();
    },
    clear: () => {
      setSearch("");
      setStatuses([]);
      restart();
    },
    sort,
    setSort,
    sortBy: (key: TSortKey) =>
      setSort((current) => ({
        key,
        isDescending: current.key === key ? !current.isDescending : key === "total",
      })),
    selected,
    toggleRow: (id: string) => setSelected((current) => toggle(current, id)),
    toggleAll: () => setSelected(selected.length === rows.length ? [] : rows.map((row) => row.id)),
    clearSelection: () => setSelected([]),
  };
}
export type TOrdersState = ReturnType<typeof useOrders>;

function toggle<TItem>(items: TItem[], item: TItem) {
  return items.includes(item) ? items.filter((other) => other !== item) : [...items, item];
}

// Orders without a date go last, in both directions.
function compare(a: TOrder, b: TOrder, sort: TSort) {
  const [first, second] = [a[sort.key], b[sort.key]];
  if (first === null || second === null) return Number(first === null) - Number(second === null);
  const order =
    typeof first === "number" && typeof second === "number"
      ? first - second
      : String(first).localeCompare(String(second));
  return sort.isDescending ? -order : order;
}
