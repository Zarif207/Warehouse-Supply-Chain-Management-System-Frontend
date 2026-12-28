import { z } from "zod";

export type THelpAnswer = { id: string; question: string; answer: string };

// `GET /problem-reports` and the body of every report command. `ANSWERED` means support replied
// and waits for the person; a reply from the person opens the report again.
const reportStatusSchema = z.enum(["OPEN", "IN_PROGRESS", "ANSWERED", "CLOSED"]);
const personSchema = z.object({ id: z.string(), name: z.string() });

export const problemReportSchema = z.object({
  id: z.string(),
  reportedBy: personSchema,
  subject: z.string(),
  message: z.string(),
  // The page where the person pressed Help, such as "/receiving".
  pagePath: z.string(),
  status: reportStatusSchema,
  createdAt: z.string(),
  replies: z.array(
    z.object({ id: z.string(), author: personSchema, body: z.string(), createdAt: z.string() }),
  ),
  company: personSchema,
});
export type TApiProblemReport = z.infer<typeof problemReportSchema>;

export type TReportStatus = z.infer<typeof reportStatusSchema>;

export type TReportMessage = {
  id: string;
  authorName: string;
  // Display text such as "18 Dec, 15:20".
  at: string;
  text: string;
};

export type TProblemReport = {
  id: string;
  // A short reference made from the id, so people can name a report on the phone.
  reference: string;
  subject: string;
  status: TReportStatus;
  reporterId: string;
  reporterName: string;
  companyName: string;
  // Path inside the workspace where the user pressed Help, such as "/receiving".
  page: string;
  // The first message is the problem itself.
  messages: TReportMessage[];
};

export type TReportFormValues = { subject: string; description: string };

// What the reply form does once the send ends; it keeps the typed text until the send worked.
export type TReplyHandlers = { onSuccess: () => void; onError: (error: unknown) => void };
