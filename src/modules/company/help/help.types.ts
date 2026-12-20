export type THelpAnswer = { id: string; question: string; answer: string };

export type TReportStatus = "open" | "in_progress" | "solved";

export type TReportMessage = {
  id: string;
  authorName: string;
  // Display text such as "18 Dec, 15:20".
  at: string;
  text: string;
};

export type TProblemReport = {
  id: string;
  number: string;
  status: TReportStatus;
  reporterName: string;
  companyName: string;
  // Path inside the workspace where the user pressed Help, such as "/receiving".
  page: string;
  screenshotName: string;
  // The first message is the problem itself.
  messages: TReportMessage[];
};

export type TReportFormValues = { description: string; screenshotName: string };
