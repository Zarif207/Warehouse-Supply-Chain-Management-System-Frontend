import { BaseImage } from "@/components/reusable-components/images/BaseImage";
import { cn } from "@/lib/cn";
import type { TProblemReport } from "../problem-reports.types";

type TReportPictureProps = {
  report: TProblemReport;
  size?: "card" | "detail";
};

// Their screenshot, or a drawing of the page they were on, standing on the road. Pink while it
// waits for an answer.
export function ReportPicture(props: TReportPictureProps) {
  const { report, size = "card" } = props;
  const isDetail = size === "detail";
  return (
    <div>
      <div
        className={cn(
          "flex justify-center px-3.5 pt-3.5",
          isDetail && "px-4.5 pt-4.5",
          report.status === "OPEN" ? "bg-primary" : "bg-primary-soft",
        )}
      >
        <div
          className={cn(
            "flex w-full flex-col overflow-hidden rounded-md bg-canvas shadow-card",
            isDetail ? "h-55 max-w-97.5" : "h-37.5 max-w-75",
          )}
        >
          <div className="flex h-9 shrink-0 items-center gap-1.75 border-b border-hairline-soft px-3">
            <span className="size-2 shrink-0 rounded-full bg-primary" />
            <span className="size-2 shrink-0 rounded-full bg-hairline" />
            <span className="size-2 shrink-0 rounded-full bg-hairline" />
            <span className="ml-2 truncate rounded-sm bg-surface-soft px-2.5 py-0.5 text-micro font-normal text-muted">
              {report.pagePath}
            </span>
          </div>
          <BaseImage
            src={report.screenshotUrl}
            alt={`Screenshot of ${report.pagePath}`}
            sizes="390px"
            className="min-h-0 flex-1 bg-canvas"
            imageClassName="object-contain"
            fallback={<PageDrawing />}
          />
        </div>
      </div>
      <div className={cn("road", isDetail ? "h-4.5" : "h-3.5")} aria-hidden="true" />
    </div>
  );
}

function PageDrawing() {
  return (
    <div className="flex size-full gap-3 p-3" aria-hidden="true">
      <div className="flex w-1/4 flex-col gap-2">
        <span className="h-2.75 rounded-xs bg-primary-soft" />
        <span className="h-2.75 rounded-xs bg-surface-strong" />
        <span className="h-2.75 rounded-xs bg-surface-strong" />
        <span className="h-2.75 rounded-xs bg-surface-strong" />
      </div>
      <div className="flex flex-1 flex-col gap-2">
        <span className="h-2.75 w-11/20 rounded-xs bg-surface-strong" />
        <span className="flex-1 rounded-sm bg-primary-soft" />
        <div className="grid grid-cols-3 gap-2">
          <span className="h-7 rounded-xs bg-surface-strong" />
          <span className="h-7 rounded-xs bg-surface-strong" />
          <span className="h-7 rounded-xs bg-surface-strong" />
        </div>
      </div>
    </div>
  );
}
