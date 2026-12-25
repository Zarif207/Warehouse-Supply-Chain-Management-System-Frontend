import { type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { IconTile, type TTileTone } from "./IconTile";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";

type TFact = { term: string; value: ReactNode };

// Names and values of one record. A list with lines, not a grid of small boxes.
export function Facts(props: { items: TFact[] }) {
  return (
    <dl className="flex flex-col divide-y divide-hairline-soft">
      {props.items.map((item) => (
        <div key={item.term} className="flex items-baseline justify-between gap-6 py-3">
          <dt className="shrink-0 text-body-sm text-muted">{item.term}</dt>
          <dd className="min-w-0 text-right text-title-sm break-words">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export type TStat = { label: string; value: string; note?: ReactNode };

// Key numbers in one strip. The number is the loudest thing, the label names it, and a note
// appears only when the number needs explaining. The unit goes in the label: "Stock value (BDT)".
export function StatStrip(props: { items: TStat[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4 lg:divide-x lg:divide-hairline-soft">
      {props.items.map((item) => (
        <div key={item.label} className="flex min-w-0 flex-col gap-0.5 lg:not-first:pl-6">
          <dt className="text-body-sm text-muted">{item.label}</dt>
          <dd className="text-display-lg tabular-nums sm:text-display-xl">{item.value}</dd>
          <ShowIf condition={item.note !== undefined}>
            <dd className="text-body-sm text-muted">{item.note}</dd>
          </ShowIf>
        </div>
      ))}
    </dl>
  );
}

export type TStatCard = TStat & { icon: LucideIcon; tone: TTileTone };

// Key numbers of a page, each with an icon of its own.
export function StatCards(props: { items: TStatCard[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {props.items.map((item) => (
        <li
          key={item.label}
          className="flex min-w-0 items-start gap-4 rounded-lg border border-hairline-soft p-5"
        >
          <IconTile icon={item.icon} tone={item.tone} />
          <div className="flex min-w-0 flex-col">
            <span className="text-body-sm text-muted">{item.label}</span>
            <span className="text-display-lg tabular-nums">{item.value}</span>
            <ShowIf condition={item.note !== undefined}>
              <span className="text-body-sm text-muted">{item.note}</span>
            </ShowIf>
          </div>
        </li>
      ))}
    </ul>
  );
}

// Record details as rows with the value in a soft tag.
export function TagFacts(props: { items: TFact[] }) {
  return (
    <dl className="flex flex-col gap-3">
      {props.items.map((item) => (
        <div key={item.term} className="flex items-center justify-between gap-6">
          <dt className="shrink-0 text-body-md">{item.term}</dt>
          <dd className="min-w-0 rounded-sm bg-surface-soft px-3 py-1.5 text-right text-title-sm">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
