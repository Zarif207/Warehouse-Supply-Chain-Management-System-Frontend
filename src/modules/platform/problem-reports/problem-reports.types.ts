import { z } from "zod";

// `ANSWERED` has no name in the PRD table (open, in progress, solved); the status names wait for
// Q21, so the screen calls it "Answered" and `CLOSED` "Solved".
export const reportStatuses = ["OPEN", "IN_PROGRESS", "ANSWERED", "CLOSED"] as const;
export type TReportStatus = (typeof reportStatuses)[number];

const personSchema = z.object({ id: z.string(), name: z.string() });

// One row of `GET /platform/problem-reports` and the body of `GET /platform/problem-reports/{id}`,
// from `mock-data/api/platform.problem-reports*.json`.
export const problemReportSchema = z.object({
  id: z.string(),
  reportedBy: personSchema,
  subject: z.string(),
  message: z.string().optional(),
  screenshotUrl: z.string().nullable().optional(),
  // Page of the workspace where the user pressed Help, such as "/receiving".
  pagePath: z.string(),
  status: z.enum(reportStatuses),
  closedAt: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  replies: z.array(
    z.object({
      id: z.string(),
      author: personSchema,
      body: z.string(),
      createdAt: z.string(),
    }),
  ),
  company: personSchema,
});
export type TProblemReport = z.infer<typeof problemReportSchema>;

export type TReportFilters = {
  status: "all" | TReportStatus;
};
