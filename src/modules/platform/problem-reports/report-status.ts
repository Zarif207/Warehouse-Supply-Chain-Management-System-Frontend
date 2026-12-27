import type { TReportStatus } from "./problem-reports.types";

export const reportStatusLabels: Record<TReportStatus, string> = {
  OPEN: "Open",
  IN_PROGRESS: "In progress",
  ANSWERED: "Answered",
  CLOSED: "Solved",
};

export const reportStatusVariants = {
  OPEN: "error",
  IN_PROGRESS: "primary",
  ANSWERED: "outline",
  CLOSED: "neutral",
} as const;

// The pill on the report page. Pink means it waits for the platform owner.
export const reportStatusPills: Record<TReportStatus, string> = {
  OPEN: "bg-primary-soft text-primary-text",
  IN_PROGRESS: "bg-warning-soft text-warning",
  ANSWERED: "bg-surface-strong text-ink",
  CLOSED: "bg-success-soft text-success",
};
