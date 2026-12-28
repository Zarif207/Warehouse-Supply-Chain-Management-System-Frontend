import { Link } from "@/components/navigation/Link";
import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/formatDate";
import { presetLinks } from "../assistant-labels";
import type { TAssistantEntry } from "../assistant.types";

type TAnswerCardProps = {
  entry: TAssistantEntry;
  base: string;
  // The preset key of a ready-made question, when the answer came from one.
  presetKey?: string;
};

const failureText = {
  FAILED: "The assistant could not answer this. Try asking it in other words.",
  LIMIT_REACHED: "You used all typed questions for the day. Ready-made questions still work.",
} as const;

export function AnswerCard(props: TAnswerCardProps) {
  const { entry, base, presetKey } = props;
  const link = presetKey ? presetLinks[presetKey] : undefined;
  const time = new Date(entry.dataAsOf).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Dhaka",
  });

  return (
    <div className="flex flex-col gap-2">
      <h3 className="max-w-sm self-end rounded-lg bg-primary-soft px-4 py-3 text-body-md text-ink">
        {entry.question}
      </h3>
      <Card className="flex flex-col gap-3 p-4">
        {entry.status === "ANSWERED" ? (
          <p className="text-body-md">{entry.answer}</p>
        ) : (
          <p role="status" className="text-body-sm text-error-strong">
            {failureText[entry.status]}
          </p>
        )}
        {entry.citations && entry.citations.length > 0 && (
          <ul className="flex flex-col gap-2">
            {entry.citations.map((citation) => (
              <li
                key={`${citation.documentName}-${citation.excerpt}`}
                className="rounded-sm bg-surface-soft p-3 text-body-sm"
              >
                <span className="text-title-sm">{citation.documentName}</span>
                <span className="block text-muted">&ldquo;{citation.excerpt}&rdquo;</span>
              </li>
            ))}
          </ul>
        )}
        <p className="text-caption-sm text-muted">
          {entry.member.name} · {formatDate(entry.createdAt.slice(0, 10))} · data as of {time}
          {entry.kind === "PRESET" && " · answered without AI"}
        </p>
        {link && entry.status === "ANSWERED" && (
          <Link
            href={`${base}/${link.segment}`}
            prefetch={false}
            className="text-body-sm underline"
          >
            {link.label}
          </Link>
        )}
      </Card>
    </div>
  );
}
