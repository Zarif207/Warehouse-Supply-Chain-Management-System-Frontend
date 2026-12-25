"use client";

import { ArrowDown, ArrowUp, ArrowUpDown, MoreHorizontal } from "lucide-react";
import { toast } from "sonner";
import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/formatDate";
import { formatBdt } from "@/lib/formatNumber";
import { Pagination } from "../kit/Pagination";
import { Initials } from "../kit/Rows";
import { Status } from "../kit/Status";
import { orderStatuses, type TOrder } from "./orders.data";
import { OrdersToolbar } from "./OrdersToolbar";
import { useOrders, type TOrdersState, type TSortKey } from "./useOrders";

export function OrdersTable() {
  const state = useOrders();
  return (
    <div className="@container flex min-w-0 flex-col gap-4">
      <OrdersToolbar state={state} />
      <NoResultFoundWrapper
        data={state.rows}
        title="No order matches"
        description="Try another word, or show every status."
        action={
          <BaseButton variant="soft" onClick={state.clear}>
            Clear search and filters
          </BaseButton>
        }
      >
        <div className="hidden @4xl:block">
          <WideTable state={state} />
        </div>
        <PhoneList state={state} />
        <Pagination
          page={state.page}
          pageSize={state.pageSize}
          total={state.total}
          noun="orders"
          onChange={state.setPage}
        />
      </NoResultFoundWrapper>
    </div>
  );
}

function WideTable(props: { state: TOrdersState }) {
  const { state } = props;
  const { rows, selected } = state;
  const isPartial = selected.length > 0 && selected.length < rows.length;

  return (
    <Table>
      <TableHeader className="bg-surface-soft">
        <TableRow>
          <TableHead className="w-12 pr-0">
            <Checkbox
              aria-label="Select every order on this page"
              checked={selected.length === rows.length}
              ref={(input) => {
                if (input) input.indeterminate = isPartial;
              }}
              onChange={state.toggleAll}
              className="block"
            />
          </TableHead>
          <SortHead state={state} sortKey="id" label="Order" />
          <SortHead state={state} sortKey="supplier" label="Supplier" />
          <TableHead>Status</TableHead>
          <SortHead state={state} sortKey="arrives" label="Arrives" />
          <SortHead state={state} sortKey="total" label="Total (BDT)" isNumber />
          <TableHead className="w-14">
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((order) => {
          const isSelected = selected.includes(order.id);
          return (
            <TableRow
              key={order.id}
              className={cn(isSelected ? "bg-surface-soft" : "hover:bg-surface-soft")}
            >
              <TableCell className="pr-0">
                <Checkbox
                  aria-label={`Select ${order.id}`}
                  checked={isSelected}
                  onChange={() => state.toggleRow(order.id)}
                  className="block"
                />
              </TableCell>
              <TableCell className="text-title-md whitespace-nowrap">
                <OrderName id={order.id} />
              </TableCell>
              <TableCell className="w-full max-w-0">
                <span className="flex items-center gap-3">
                  <Initials name={order.supplier} />
                  <span className="min-w-0">
                    <span className="block truncate text-title-sm" title={order.supplier}>
                      {order.supplier}
                    </span>
                    <span className="block truncate text-caption font-normal text-muted">
                      {order.warehouse}
                    </span>
                  </span>
                </span>
              </TableCell>
              <TableCell>
                <Status isInColumn tone={orderStatuses[order.status]}>
                  {order.status}
                </Status>
              </TableCell>
              <TableCell className="whitespace-nowrap tabular-nums">
                <Arrival order={order} />
              </TableCell>
              <TableCell className="text-right whitespace-nowrap tabular-nums">
                {formatBdt(order.total).replace("BDT ", "")}
              </TableCell>
              <TableCell className="py-2 pl-0">
                <OrderMenu order={order} />
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}

// The same rows on a phone: no sideways scrolling, and the three facts that decide what to open.
function PhoneList(props: { state: TOrdersState }) {
  const { rows, selected, toggleRow } = props.state;
  return (
    <ul className="flex flex-col divide-y divide-hairline-soft border-y border-hairline-soft @4xl:hidden">
      {rows.map((order) => (
        <li key={order.id} className="flex items-start gap-3 py-4">
          <Checkbox
            aria-label={`Select ${order.id}`}
            checked={selected.includes(order.id)}
            onChange={() => toggleRow(order.id)}
            className="mt-0.5"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-title-md">
                <OrderName id={order.id} />
              </span>
              <span className="text-title-md tabular-nums">{formatBdt(order.total)}</span>
            </div>
            <span className="line-clamp-2 text-body-sm text-muted">{order.supplier}</span>
            <Status tone={orderStatuses[order.status]}>{order.status}</Status>
          </div>
          <OrderMenu order={order} />
        </li>
      ))}
    </ul>
  );
}

function Arrival(props: { order: TOrder }) {
  const { arrives } = props.order;
  if (arrives === null) return <span className="text-muted">No date yet</span>;
  return formatDate(arrives);
}

type TSortHeadProps = {
  state: TOrdersState;
  sortKey: TSortKey;
  label: string;
  isNumber?: boolean;
};

function SortHead(props: TSortHeadProps) {
  const { state, sortKey, label, isNumber = false } = props;
  const isActive = state.sort.key === sortKey;
  return (
    <TableHead
      aria-sort={isActive ? (state.sort.isDescending ? "descending" : "ascending") : undefined}
      className={cn("whitespace-nowrap", isNumber && "text-right")}
    >
      <button
        type="button"
        onClick={() => state.sortBy(sortKey)}
        className={cn(
          "inline-flex min-h-6 items-center gap-1 rounded-xs hover:text-ink",
          isActive && "font-semibold text-ink",
        )}
      >
        {label}
        <SortIcon isActive={isActive} isDescending={state.sort.isDescending} />
      </button>
    </TableHead>
  );
}

function SortIcon(props: { isActive: boolean; isDescending: boolean }) {
  if (!props.isActive) return <ArrowUpDown className="size-4" aria-hidden="true" />;
  if (props.isDescending) return <ArrowDown className="size-4" aria-hidden="true" />;
  return <ArrowUp className="size-4" aria-hidden="true" />;
}

// The sample order that has a page of its own.
function OrderName(props: { id: string }) {
  if (props.id !== "PO-2041") return props.id;
  return (
    <Link href="/demo-ui#order" className="rounded-xs underline underline-offset-4">
      {props.id}
    </Link>
  );
}

function OrderMenu(props: { order: TOrder }) {
  const { id, status } = props.order;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <BaseButton variant="ghost" size="icon" aria-label={`Actions for ${id}`}>
          <MoreHorizontal aria-hidden="true" />
        </BaseButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onSelect={() => toast.info(`${id} opened`)}>Open order</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => toast.success(`${id} copied into a new draft`)}>
          Copy as new
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          disabled={status !== "Draft"}
          className="not-data-disabled:text-error-strong"
          onSelect={() => toast.success(`${id} deleted`)}
        >
          Delete draft
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
