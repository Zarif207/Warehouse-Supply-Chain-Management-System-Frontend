"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { cn } from "@/lib/cn";
import { SidebarLink, WaitingBadge } from "@/modules/shared/app-shell/SidebarLink";
import type { TNavArea } from "./workspace-nav";

type TSidebarGroupProps = {
  base: string;
  area: TNavArea;
  activeSegment: string | null;
  waiting: Record<string, number | undefined>;
};

// A section with its pages under it. Closed, it keeps showing how much work waits inside.
export function SidebarGroup(props: TSidebarGroupProps) {
  const { base, area, activeSegment, waiting } = props;
  const [isOpen, setOpen] = useState(true);
  const Icon = area.icon;
  const total = area.pages.reduce((sum, page) => sum + (waiting[page.segment] ?? 0), 0);

  return (
    <div>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setOpen((current) => !current)}
        className="flex h-9 w-full cursor-pointer items-center gap-2.5 rounded-sm px-2.5 text-left text-body-sm font-bold text-ink hover:bg-surface-soft"
      >
        <Icon className="size-4.5 shrink-0" aria-hidden="true" />
        <span className="flex-1">{area.label}</span>
        <ShowIf condition={!isOpen}>
          <WaitingBadge count={total} />
        </ShowIf>
        <ChevronDown
          className={cn("size-4 shrink-0 text-muted transition-transform", !isOpen && "-rotate-90")}
          aria-hidden="true"
        />
      </button>
      <SmoothResizeWrapper>
        <ShowIf condition={isOpen}>
          <div className="ml-4.5 flex flex-col gap-0.5 border-l-2 border-hairline-soft pl-2.5">
            {area.pages.map((page) => (
              <SidebarLink
                key={page.segment}
                href={`${base}/${page.segment}`}
                label={page.label}
                isActive={page.segment === activeSegment}
                count={waiting[page.segment]}
              />
            ))}
          </div>
        </ShowIf>
      </SmoothResizeWrapper>
    </div>
  );
}
