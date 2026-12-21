import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMock, loadMockCommand } from "@/lib/mockAdapter";
import {
  assistantEntrySchema,
  assistantSchema,
  type TAssistant,
  type TAssistantEntry,
} from "../assistant.types";

const HISTORY_LIMIT = 50;

export async function getAssistant(signal?: AbortSignal): Promise<TAssistant> {
  if (env.apiMocks) return (await loadMock<TAssistant>("assistant")).data;
  return (await apiClient<TAssistant>("/assistant", { signal, schema: assistantSchema })).data;
}

// The latest questions of the whole company, newest first.
export async function getAssistantHistory(signal?: AbortSignal): Promise<TAssistantEntry[]> {
  if (env.apiMocks) {
    return (await loadMock<TAssistantEntry[]>("assistant.history", { limit: HISTORY_LIMIT })).data;
  }
  return (
    await apiClient<TAssistantEntry[]>("/assistant/history", {
      query: { page: 1, limit: HISTORY_LIMIT },
      signal,
      schema: z.array(assistantEntrySchema),
    })
  ).data;
}

export async function askPreset(preset: string): Promise<TAssistantEntry> {
  if (env.apiMocks) return (await loadMockCommand<TAssistantEntry>("assistant.presets")).data;
  return (
    await apiClient<TAssistantEntry>("/assistant/presets", {
      method: "POST",
      body: { preset },
      schema: assistantEntrySchema,
    })
  ).data;
}

export async function askQuestion(question: string): Promise<TAssistantEntry> {
  if (env.apiMocks) return (await loadMockCommand<TAssistantEntry>("assistant.questions")).data;
  return (
    await apiClient<TAssistantEntry>("/assistant/questions", {
      method: "POST",
      body: { question },
      schema: assistantEntrySchema,
    })
  ).data;
}
