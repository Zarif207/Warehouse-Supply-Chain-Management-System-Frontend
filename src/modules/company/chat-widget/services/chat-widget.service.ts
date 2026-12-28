import { apiClient } from "@/lib/apiClient";
import { chatReplySchema, type TChatReply, type TChatTurn } from "../chat-widget.types";

// Questions offered on an empty conversation.
export const chatSuggestions = [
  "What is the stock level across warehouses?",
  "Which items are low on stock?",
  "Which shops have dues?",
  "Which orders are waiting to be confirmed?",
];

// The backend reads at most the last 20 turns.
const MAX_TURNS_SENT = 20;

// The assistant calls a language model, so an answer can take around 20 seconds. A POST waits up to
// 45 seconds in apiClient, which covers that.
export async function sendMessage(messages: TChatTurn[]): Promise<TChatReply> {
  const { data } = await apiClient("/assistant/chat", {
    method: "POST",
    body: { messages: messages.slice(-MAX_TURNS_SENT) },
    schema: chatReplySchema,
  });
  return data;
}
