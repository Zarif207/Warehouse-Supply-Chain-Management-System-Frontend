"use client";

import { useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import { Link } from "@/components/navigation/Link";
import { usePrefetchRoute } from "@/components/navigation/usePrefetchOnIntent";
import { cn } from "@/lib/cn";

export type TColumn<TRow> = {
  key: string;
  header: string;
  cell: (row: TRow) => ReactNode;
  align?: "right";
  // Where the value goes on the phone card. "fact" (default) is listed under the title.
  phone?: "title" | "status" | "fact" | "amount" | "hidden";
  className?: string;
};

type TDataTableProps<TRow> = {
  rows: TRow[];
  columns: TColumn<TRow>[];
  getKey: (row: TRow) => string;
  // The whole row opens this page.
  rowHref?: (row: TRow) => string;
  // Or the whole row opens something over the page.
  onRowClick?: (row: TRow) => void;
  // Names the row for screen readers when it opens something.
  rowLabel?: (row: TRow) => string;
  // The row whose drawer is open stays marked.
  activeKey?: string | null;
  rowClassName?: (row: TRow) => string | undefined;
  caption: string;
};

// Rows of at least 64px; below 768px each row is a card (UI-03).
export function DataTable<TRow>(props: TDataTableProps<TRow>) {
  return (
    <>
      <Table {...props} />
      <Cards {...props} />
    </>
  );
}

function Table<TRow>(props: TDataTableProps<TRow>) {
  const { rows, columns, getKey, activeKey, caption } = props;
  const open = useOpenRow(props);

  return (
    <div className="hidden overflow-x-auto md:block">
      <table className="w-full text-left text-body-sm tabular-nums">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-hairline bg-surface-soft">
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={cn(
                  "h-11 px-3 text-caption-sm font-semibold whitespace-nowrap text-muted first:pl-6 last:pr-6",
                  column.align === "right" && "text-right",
                  column.className,
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const key = getKey(row);
            return (
              <tr
                key={key}
                onClick={open.isClickable ? (event) => open.fromClick(event, row) : undefined}
                onMouseEnter={() => open.prefetch(row)}
                className={cn(
                  "border-b border-hairline-soft last:border-b-0",
                  open.isClickable && "cursor-pointer hover:bg-surface-soft",
                  activeKey === key && "bg-primary-soft",
                  props.rowClassName?.(row),
                )}
              >
                {columns.map((column, index) => (
                  <td
                    key={column.key}
                    className={cn(
                      "h-16 px-3 py-3 first:pl-6 last:pr-6",
                      column.align === "right" && "text-right",
                      column.className,
                    )}
                  >
                    {index === 0 ? (
                      <RowTarget row={row} table={props}>
                        {column.cell(row)}
                      </RowTarget>
                    ) : (
                      column.cell(row)
                    )}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Cards<TRow>(props: TDataTableProps<TRow>) {
  const { rows, columns, getKey, activeKey, caption } = props;
  const open = useOpenRow(props);
  const title = columns.find((column) => column.phone === "title") ?? columns[0];
  const status = columns.find((column) => column.phone === "status");
  const amount = columns.find((column) => column.phone === "amount");
  const facts = columns.filter((column) => column !== title && (column.phone ?? "fact") === "fact");

  return (
    <ul aria-label={caption} className="md:hidden">
      {rows.map((row) => {
        const key = getKey(row);
        return (
          <li
            key={key}
            onClick={open.isClickable ? (event) => open.fromClick(event, row) : undefined}
            className={cn(
              "flex flex-col gap-2 border-b border-hairline-soft px-4 py-4 tabular-nums last:border-b-0",
              open.isClickable && "cursor-pointer active:bg-surface-soft",
              activeKey === key && "bg-primary-soft",
              props.rowClassName?.(row),
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 text-body-md">
                <RowTarget row={row} table={props}>
                  {title.cell(row)}
                </RowTarget>
              </div>
              {status?.cell(row)}
            </div>
            <div className="flex items-end justify-between gap-3">
              <dl className="flex min-w-0 flex-col gap-1 text-body-sm">
                {facts.map((column) => (
                  <div key={column.key} className="flex items-baseline gap-2">
                    <dt className="shrink-0 text-muted">{column.header}</dt>
                    <dd className="min-w-0">{column.cell(row)}</dd>
                  </div>
                ))}
              </dl>
              {amount ? <div className="shrink-0 text-title-md">{amount.cell(row)}</div> : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

// The first cell holds the real link or button, so the keyboard reaches every row.
function RowTarget<TRow>(props: { row: TRow; table: TDataTableProps<TRow>; children: ReactNode }) {
  const { row, table, children } = props;
  const { rowHref, onRowClick, rowLabel } = table;

  if (rowHref) {
    return (
      <Link href={rowHref(row)} className="block rounded-xs font-semibold">
        {children}
      </Link>
    );
  }
  if (onRowClick) {
    return (
      <button
        type="button"
        aria-label={rowLabel?.(row)}
        onClick={() => onRowClick(row)}
        className="block w-full cursor-pointer rounded-xs text-left font-semibold"
      >
        {children}
      </button>
    );
  }
  return <div className="font-semibold">{children}</div>;
}

function useOpenRow<TRow>(props: TDataTableProps<TRow>) {
  const { rowHref, onRowClick } = props;
  const router = useRouter();
  const prefetchRoute = usePrefetchRoute();

  return {
    isClickable: Boolean(rowHref || onRowClick),
    prefetch: (row: TRow) => prefetchRoute(rowHref?.(row)),
    // A click on a control inside the row belongs to that control.
    fromClick: (event: MouseEvent, row: TRow) => {
      const target = event.target as Element;
      if (target.closest("a, button, input, label, [role='menuitem']")) return;
      if (rowHref) router.push(rowHref(row));
      else onRowClick?.(row);
    },
  };
}

// The second line of a first column, or of any two-line cell.
export function CellDetail(props: { children: ReactNode; tone?: "muted" | "problem" }) {
  const { children, tone = "muted" } = props;
  return (
    <span
      className={cn(
        "block text-caption-sm font-normal",
        tone === "problem" ? "font-semibold text-error-strong" : "text-muted",
      )}
    >
      {children}
    </span>
  );
}
