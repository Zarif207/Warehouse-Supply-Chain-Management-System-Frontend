"use client";

import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { answerTypedQuestion, readyMadeQuestions } from "../assistant-answer";
import type { TAnswer, TAssistantData, TConversationItem } from "../assistant.types";
import { CompanyDocumentsCard } from "./CompanyDocumentsCard";
import { Conversation } from "./Conversation";

type TAssistantSectionProps = {
  data: TAssistantData;
  base: string;
};

// Layout follows docs/design Assistant; the rules are in the PRD section "AI assistant".
export function AssistantSection(props: TAssistantSectionProps) {
  const { data, base } = props;
  const [items, setItems] = useState<TConversationItem[]>([]);
  const [documents, setDocuments] = useState(data.documents);
  const [typedLeft, setTypedLeft] = useState(data.typedLeft);
  const [question, setQuestion] = useState("");
  const isUsedUp = typedLeft === 0;

  const addItem = (text: string, answer: TAnswer, isReadyMade: boolean) =>
    setItems((current) => [
      ...current,
      { id: crypto.randomUUID(), question: text, isReadyMade, answer },
    ]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = question.trim();
    if (!text || isUsedUp) return;
    addItem(text, answerTypedQuestion(text, data.answers, documents), false);
    setTypedLeft((current) => current - 1);
    setQuestion("");
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Ask your warehouse"
        description="Ask about your stock in plain words. It only uses data you are allowed to see, and says so when it cannot find an answer."
        actions={
          <Badge variant={isUsedUp ? "error" : "neutral"} role="status">
            {typedLeft} of {data.typedLimit} typed questions left today
          </Badge>
        }
      />

      <div className="grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
        <Card className="flex min-w-0 flex-col">
          <Conversation items={items} dataTime={data.dataTime} base={base} />
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-2 border-t border-hairline p-4 sm:px-6"
          >
            <Label htmlFor="assistant-question">Your question</Label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Input
                id="assistant-question"
                value={question}
                maxLength={300}
                autoComplete="off"
                disabled={isUsedUp}
                placeholder="Which products will expire this month?"
                aria-describedby="assistant-hint"
                onChange={(event) => setQuestion(event.target.value)}
              />
              <Button type="submit" className="h-14" disabled={isUsedUp || !question.trim()}>
                Ask
              </Button>
            </div>
            <p id="assistant-hint" className="text-caption-sm text-muted">
              {isUsedUp
                ? "Today's typed questions are used up. Ready-made questions still work."
                : "The assistant cannot change stock, create orders or send emails."}
            </p>
          </form>
        </Card>

        <div className="flex min-w-0 flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Ready-made questions · no limit</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              {readyMadeQuestions.map((item) => (
                <button
                  key={item.topic}
                  type="button"
                  onClick={() => addItem(item.question, data.answers[item.topic], true)}
                  className="min-h-11 rounded-sm border border-hairline px-4 py-2 text-left text-body-sm hover:border-ink"
                >
                  {item.question}
                </button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Planner suggestions</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              {data.suggestions.map((item) => (
                <div key={item.id} className="flex flex-col items-start gap-1">
                  <span className="text-caption-sm text-muted">{item.kind}</span>
                  <p className="text-title-sm">{item.title}</p>
                  <p className="text-body-sm text-muted">{item.reason}</p>
                  <Link
                    href={`${base}/${item.segment}`}
                    prefetch={false}
                    className="text-caption underline"
                  >
                    {item.actionLabel}
                  </Link>
                </div>
              ))}
            </CardContent>
          </Card>

          <CompanyDocumentsCard
            documents={documents}
            onAdd={(document) => {
              setDocuments((current) => [...current, document]);
              toast.success(`${document.name} added.`);
            }}
            onRemove={(document) => {
              setDocuments((current) => current.filter((item) => item.id !== document.id));
              toast.success(`${document.name} removed.`);
            }}
          />
        </div>
      </div>
    </div>
  );
}
