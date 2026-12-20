export type TAssistantTopic = "running_out" | "dues" | "expiring" | "late";

export type TAnswer = {
  text: string;
  table?: { columns: string[]; rows: string[][] };
  // Page under /workspace/[companySlug]/ where the user can check a stock answer.
  link?: { label: string; segment: string };
  // Set when the answer comes from a company document: its name and the part that was used.
  source?: { documentName: string; part: string };
};

export type TConversationItem = {
  id: string;
  question: string;
  // A ready-made question is answered by normal code, without AI and without a limit.
  isReadyMade: boolean;
  answer: TAnswer;
};

export type TDocumentPart = { title: string; text: string };

export type TCompanyDocument = {
  id: string;
  name: string;
  // Empty while the file is not read yet, so the assistant cannot answer from it.
  parts: TDocumentPart[];
};

export type TSuggestion = {
  id: string;
  kind: string;
  title: string;
  reason: string;
  actionLabel: string;
  segment: string;
};

export type TAssistantData = {
  // Time of the stock data, such as "today, 10:42".
  dataTime: string;
  answers: Record<TAssistantTopic, TAnswer>;
  suggestions: TSuggestion[];
  documents: TCompanyDocument[];
  typedLimit: number;
  typedLeft: number;
};
