import type { TAnswer, TAssistantTopic, TCompanyDocument, TDocumentPart } from "./assistant.types";

export const readyMadeQuestions: { topic: TAssistantTopic; question: string }[] = [
  { topic: "running_out", question: "What will run out soon?" },
  { topic: "dues", question: "Which shops owe us money?" },
  { topic: "expiring", question: "What will expire soon?" },
  { topic: "late", question: "Which deliveries are late?" },
];

export const maxDocumentMb = 5;

const notFound: TAnswer = {
  text: "I could not find an answer to this in the data you are allowed to see, so I will not guess. Try a ready-made question, or use other words.",
};

// Words that appear in almost every question and say nothing about its subject.
const commonWords = new Set(
  "what when where which about does have from that this with your their there will would should could many much long company warehouse please tell".split(
    " ",
  ),
);

// TEMPORARY: until the backend and the AI service exist, a typed question is matched by its words.
// It must keep the PRD rule: when nothing fits, say so and do not guess.
export function answerTypedQuestion(
  question: string,
  answers: Record<TAssistantTopic, TAnswer>,
  documents: TCompanyDocument[],
): TAnswer {
  const topic = findTopic(question.toLowerCase());
  if (topic) return answers[topic];
  return answerFromDocuments(question, documents) ?? notFound;
}

export function checkDocument(file: File) {
  if (!/\.(pdf|txt)$/i.test(file.name)) return "Choose a PDF or a text file.";
  if (file.size === 0) return "This file is empty.";
  if (file.size > maxDocumentMb * 1024 * 1024) {
    return `The file is larger than ${maxDocumentMb} MB.`;
  }
  return "";
}

// One part per paragraph, named after its place in the file.
export function toDocumentParts(text: string): TDocumentPart[] {
  return text
    .split(/\r?\n\s*\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph, index) => ({ title: `Paragraph ${index + 1}`, text: paragraph }));
}

function findTopic(question: string): TAssistantTopic | null {
  if (/\bexpir/.test(question)) return "expiring";
  if (/run(s|ning)? out|low stock|\breorder/.test(question)) return "running_out";
  if (/\b(late|delayed)\b/.test(question) && /deliver|order|supplier|arriv/.test(question)) {
    return "late";
  }
  // What the company owes its suppliers is a different question, and it has no answer here.
  if (/\b(owes?|dues?|overdue)\b/.test(question) && !/supplier/.test(question)) return "dues";
  return null;
}

// Picks the part that shares the most words with the question. Two shared words are needed, or one
// when the question has only one useful word.
function answerFromDocuments(question: string, documents: TCompanyDocument[]): TAnswer | null {
  const words = toWords(question);
  const needed = Math.min(2, words.size);
  if (needed === 0) return null;

  let best: { document: TCompanyDocument; part: TDocumentPart; score: number } | null = null;
  for (const document of documents) {
    for (const part of document.parts) {
      const partWords = toWords(`${document.name} ${part.title} ${part.text}`);
      const score = [...words].filter((word) => partWords.has(word)).length;
      if (score >= needed && score > (best?.score ?? 0)) best = { document, part, score };
    }
  }
  if (!best) return null;
  return {
    text: best.part.text,
    source: { documentName: best.document.name, part: best.part.title },
  };
}

// Plurals lose their "s", so "returns" matches "return".
function toWords(text: string) {
  const words = text.toLowerCase().match(/[\p{L}\p{M}]{4,}/gu) ?? [];
  return new Set(
    words.filter((word) => !commonWords.has(word)).map((word) => word.replace(/s$/, "")),
  );
}
