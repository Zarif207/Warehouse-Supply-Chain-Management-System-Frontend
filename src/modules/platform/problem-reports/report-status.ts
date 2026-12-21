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
