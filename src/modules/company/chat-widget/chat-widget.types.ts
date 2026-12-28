import { z } from "zod";

// A table answer: every row has one cell per column.
export const chatTableSchema = z.object({
  caption: z.string().optional(),
  columns: z.array(z.string()).min(1),
  rows: z.array(z.array(z.string())),
});
export type TChatTable = z.infer<typeof chatTableSchema>;

// What the backend returns for one question. `suggestions` are follow-up questions to offer.
export const chatReplySchema = z.object({
  text: z.string(),
  table: chatTableSchema.optional(),
  suggestions: z.array(z.string()).optional(),
});
export type TChatReply = z.infer<typeof chatReplySchema>;

// One turn sent to the backend as history.
export type TChatTurn = { role: "user" | "assistant"; text: string };

// One turn shown in the panel. Only the newest assistant turn keeps its follow-up suggestions.
export type TChatMessage = TChatTurn & {
  id: string;
  table?: TChatTable;
  suggestions: string[];
};
