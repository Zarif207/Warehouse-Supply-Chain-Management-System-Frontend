import { CircleCheck, Info, TriangleAlert, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";

type TNoticeTone = "info" | "success" | "warning" | "error";

const tones: Record<TNoticeTone, { icon: LucideIcon; surface: string; accent: string }> = {
  info: { icon: Info, surface: "bg-surface-strong", accent: "text-ink" },
  success: { icon: CircleCheck, surface: "bg-success-soft", accent: "text-success" },
  warning: { icon: TriangleAlert, surface: "bg-warning-soft", accent: "text-warning" },
  error: { icon: TriangleAlert, surface: "bg-error-soft", accent: "text-error-strong" },
};

type TNoticeProps = {
  tone: TNoticeTone;
  title: string;
  // What to do about it, not a second way to say the title.
  children?: ReactNode;
  action?: ReactNode;
  className?: string;
};

// A message that belongs to a place on the page and stays until the cause is gone.
export function Notice(props: TNoticeProps) {
  const { tone, title, children, action, className } = props;
  const { icon: Icon, surface, accent } = tones[tone];
  return (
    <div
      role={tone === "error" ? "alert" : undefined}
      className={cn(
        "flex flex-col gap-3 rounded-md px-4 py-3.5 sm:flex-row sm:items-center",
        surface,
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 gap-3">
        <Icon className={cn("mt-0.5 size-5 shrink-0", accent)} aria-hidden="true" />
        <div className="flex min-w-0 flex-col text-ink">
          <p className="text-title-md">{title}</p>
          <ShowIf condition={children !== undefined}>
            <div className="text-body-sm text-pretty">{children}</div>
          </ShowIf>
        </div>
      </div>
      {action}
    </div>
  );
}
