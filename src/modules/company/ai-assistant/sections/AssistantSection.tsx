"use client";

import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { ChevronRight, Send } from "lucide-react";
import { env } from "@/configs/env_config";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Input } from "@/components/ui/input";
import { getPresetLabel } from "../assistant-labels";
import { maxQuestionLength, type TAssistant, type TAssistantEntry } from "../assistant.types";
import { useAskPreset, useAskQuestion } from "../services/assistant.service.hooks";
import { AnswerCard } from "./AnswerCard";

type TAssistantSectionProps = {
  assistant: TAssistant;
  history: TAssistantEntry[];
  base: string;
};

type TShownEntry = { entry: TAssistantEntry; presetKey?: string };

export function AssistantSection(props: TAssistantSectionProps) {
  const { assistant, history, base } = props;
  const [question, setQuestion] = useState("");
  const [error, setError] = useState<string>();
  // The answer just given, shown first. It joins the history once the list reloads.
  const [fresh, setFresh] = useState<TShownEntry[]>([]);
  const askPreset = useAskPreset();
  const askQuestion = useAskQuestion();

  const left = Math.max(0, assistant.typedLimitPerDay - assistant.typedUsedToday);
  const isBusy = askPreset.isPending || askQuestion.isPending;
  const freshIds = new Set(fresh.map((item) => item.entry.id));
  const shown: TShownEntry[] = [
    ...fresh,
    ...history.filter((entry) => !freshIds.has(entry.id)).map((entry) => ({ entry })),
  ];

  const handlePreset = (preset: string) =>
    askPreset.mutate(preset, {
      onSuccess: (entry) =>
        setFresh((current) => [
          { entry, presetKey: env.apiMocks ? undefined : preset },
          ...current.filter((item) => item.entry.id !== entry.id),
        ]),
      onError: (failure) => toast.error(failure.message),
    });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = question.trim();
    if (!text) {
      setError("Type your question.");
      return;
    }
    if (text.length > maxQuestionLength) {
      setError(`Use ${maxQuestionLength} characters or fewer.`);
      return;
    }
    setError(undefined);
    askQuestion.mutate(text, {
      onSuccess: (entry) => {
        setFresh((current) => [{ entry }, ...current.filter((item) => item.entry.id !== entry.id)]);
        setQuestion("");
      },
      onError: (failure) => toast.error(failure.message),
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <p className="text-body-sm text-muted">
        {env.apiMocks
          ? "Sample answers from the demo dataset; responses are fixed examples, not live answers, and questions are not saved."
          : "Answers use the data available to your account. The assistant does not make changes to your stock."}
      </p>

      <section aria-labelledby="ask-heading" className="flex flex-col gap-4">
        <h2 id="ask-heading" className="text-title-md">
          Ready-made questions · no limit
        </h2>
        <ul className="flex flex-col gap-2">
          {assistant.presets.map((preset) => (
            <li key={preset}>
              <BaseButton
                variant="secondary"
                size="sm"
                className="w-full justify-between"
                isLoading={askPreset.isPending && askPreset.variables === preset}
                disabled={isBusy}
                onClick={() => handlePreset(preset)}
              >
                {getPresetLabel(preset)} <ChevronRight aria-hidden="true" />
              </BaseButton>
            </li>
          ))}
        </ul>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Input
              aria-label="Your question"
              aria-invalid={error ? true : undefined}
              placeholder="Ask a question"
              value={question}
              maxLength={maxQuestionLength}
              disabled={left === 0}
              onChange={(event) => setQuestion(event.target.value)}
            />
            <BaseButton
              type="submit"
              size="icon"
              aria-label="Send question"
              isLoading={askQuestion.isPending}
              disabled={isBusy || left === 0}
            >
              <Send aria-hidden="true" />
            </BaseButton>
          </div>
          {error && (
            <p role="alert" className="text-body-sm text-error-strong">
              {error}
            </p>
          )}
          <p className="text-body-sm text-muted" aria-live="polite">
            {left === 0
              ? "You used all typed questions today. Ready-made questions still work."
              : `${left} of ${assistant.typedLimitPerDay} typed questions left today`}
          </p>
        </form>
      </section>
      <section aria-labelledby="history-heading" className="flex flex-col gap-4">
        <h2 id="history-heading" className="text-title-md">
          Recent questions
        </h2>
        <NoResultFoundWrapper
          data={shown}
          fallback={
            <p className="text-body-sm text-muted">No question yet. Start with a ready-made one.</p>
          }
        >
          <ul className="flex flex-col gap-4">
            {shown.map(({ entry, presetKey }) => (
              <li key={entry.id}>
                <AnswerCard entry={entry} base={base} presetKey={presetKey} />
              </li>
            ))}
          </ul>
        </NoResultFoundWrapper>
      </section>
    </div>
  );
}
