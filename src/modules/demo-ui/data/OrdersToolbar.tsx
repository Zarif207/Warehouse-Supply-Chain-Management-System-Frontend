"use client";

import { ListFilter, Search, X } from "lucide-react";
import { toast } from "sonner";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Choice } from "../kit/Choice";
import { Popover, PopoverContent, PopoverTrigger } from "../kit/Floating";
import { orderStatuses, type TOrderStatus } from "./orders.data";
import type { TOrdersState, TSort, TSortKey } from "./useOrders";

// Selecting rows swaps the search row for the actions, in the same height, so the table never moves.
export function OrdersToolbar(props: { state: TOrdersState }) {
  const { state } = props;
  if (state.selected.length > 0) return <BulkBar state={state} />;
  return <SearchBar state={state} />;
}

function SearchBar(props: { state: TOrdersState }) {
  const { state } = props;
  const { statuses } = state;
  return (
    <div className="flex min-h-12 flex-wrap items-center gap-3">
      <div className="relative min-w-48 flex-1 md:max-w-sm">
        <Search
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
        <Input
          type="search"
          aria-label="Search order or supplier"
          placeholder="Order or supplier"
          value={state.search}
          onChange={(event) => state.setSearch(event.target.value)}
          className="pl-12"
        />
      </div>
      <Popover>
        <PopoverTrigger asChild>
          <BaseButton variant="soft">
            <ListFilter aria-hidden="true" />
            Status
            <ShowIf condition={statuses.length > 0}>
              <span className="tabular-nums">({statuses.length})</span>
            </ShowIf>
          </BaseButton>
        </PopoverTrigger>
        <PopoverContent align="start" aria-label="Filter by status">
          <div className="flex flex-col">
            {(Object.keys(orderStatuses) as TOrderStatus[]).map((status) => (
              <Choice
                key={status}
                type="checkbox"
                label={status}
                checked={statuses.includes(status)}
                onChange={() => state.toggleStatus(status)}
              />
            ))}
          </div>
        </PopoverContent>
      </Popover>
      <Select
        aria-label="Sort by"
        value={toSortValue(state.sort)}
        onChange={(event) => state.setSort(fromSortValue(event.target.value))}
        className="w-auto min-w-44 @4xl:hidden"
      >
        <option value="id-down">Newest first</option>
        <option value="total-down">Largest total</option>
        <option value="arrives-up">Arrives soonest</option>
        <option value="supplier-up">Supplier, A to Z</option>
      </Select>
      <ShowIf condition={statuses.length > 0}>
        <BaseButton variant="ghost" onClick={state.clear}>
          Clear
        </BaseButton>
      </ShowIf>
    </div>
  );
}

function BulkBar(props: { state: TOrdersState }) {
  const { selected, clearSelection } = props.state;
  const finish = (message: string) => {
    toast.success(message);
    clearSelection();
  };
  return (
    <div
      className="flex min-h-12 flex-wrap items-center gap-3"
      role="group"
      aria-label="Selected orders"
    >
      <BaseButton
        variant="ghost"
        size="icon"
        aria-label="Clear the selection"
        onClick={clearSelection}
      >
        <X aria-hidden="true" />
      </BaseButton>
      <p className="text-title-md tabular-nums" role="status">
        {selected.length} selected
      </p>
      <BaseButton
        variant="soft"
        onClick={() => finish(`${selected.length} orders saved as a file`)}
      >
        Export
      </BaseButton>
      <BaseButton
        variant="soft"
        onClick={() => finish(`${selected.length} orders copied into new drafts`)}
      >
        Copy as new
      </BaseButton>
    </div>
  );
}

function toSortValue(sort: TSort) {
  return `${sort.key}-${sort.isDescending ? "down" : "up"}`;
}

function fromSortValue(value: string): TSort {
  const [key, direction] = value.split("-");
  return { key: key as TSortKey, isDescending: direction === "down" };
}
