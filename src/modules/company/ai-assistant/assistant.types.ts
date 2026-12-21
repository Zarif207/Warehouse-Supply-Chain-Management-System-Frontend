import { z } from "zod";

// `GET /assistant`: the day's typed-question allowance and the ready-made questions.
export const assistantSchema = z.object({
  typedLimitPerDay: z.number(),
  typedUsedToday: z.number(),
  // Keys of the ready-made questions. They are answered from the app's own data, with no limit.
  presets: z.array(z.string()),
});
export type TAssistant = z.infer<typeof assistantSchema>;

export const answerStatuses = ["ANSWERED", "FAILED", "LIMIT_REACHED"] as const;

export const assistantEntrySchema = z.object({
  id: z.string(),
  member: z.object({ id: z.string(), name: z.string() }),
  kind: z.enum(["PRESET", "TYPED"]),
  question: z.string(),
  answer: z.string().nullable(),
  dataAsOf: z.string(),
  // The part of a company document the answer came from. Preset answers have none.
  citations: z.array(z.object({ documentName: z.string(), excerpt: z.string() })).nullable(),
  status: z.enum(answerStatuses),
  createdAt: z.string(),
});
export type TAssistantEntry = z.infer<typeof assistantEntrySchema>;

export const maxQuestionLength = 500;
