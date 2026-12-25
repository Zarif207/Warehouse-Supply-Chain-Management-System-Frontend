"use client";

import type { ReactNode } from "react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { useDemoRows } from "../useDemoRows";

type TDataSectionProps<TRow> = {
  title: string;
  rows: TRow[];
  delay: number;
  showCount?: boolean;
  skeleton: ReactNode;
  children: (rows: TRow[]) => ReactNode;
};

// The card and title are always there. Only the body waits, with a skeleton of the same height.
export function DataSection<TRow>(props: TDataSectionProps<TRow>) {
  const { title, rows, delay, showCount = false, skeleton, children } = props;
  const query = useDemoRows(title, rows, delay);
  const data = query.data ?? [];

  return (
    <section className="rounded-md bg-canvas">
      <header className="flex gap-3 border-b border-hairline-soft items-baseline px-5 py-5 sm:px-8">
        <h2 className="text-display-md">{title}</h2>
        {/* No count until it is known: a 0 during loading reads as "none". */}
        <ShowIf condition={showCount && !query.isPending}>
          <span className="text-body-md text-muted tabular-nums">{data.length}</span>
        </ShowIf>
      </header>
      <SmoothResizeWrapper>
        <div className="px-5 py-3 sm:px-8">
          <CustomSuspense isLoading={query.isPending} fallback={skeleton}>
            <NoResultFoundWrapper data={data} title="Nothing here yet">
              {children(data)}
            </NoResultFoundWrapper>
          </CustomSuspense>
        </div>
      </SmoothResizeWrapper>
    </section>
  );
}
