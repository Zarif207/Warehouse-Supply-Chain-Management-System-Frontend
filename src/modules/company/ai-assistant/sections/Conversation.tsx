import { Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link } from "@/components/navigation/Link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { TConversationItem } from "../assistant.types";

type TConversationProps = {
  items: TConversationItem[];
  dataTime: string;
  base: string;
};

export function Conversation(props: TConversationProps) {
  const { items, dataTime, base } = props;
  const logRef = useRef<HTMLDivElement>(null);

  // Show the newest question at the top of the box, so a long answer is read from its start.
  useEffect(() => {
    const log = logRef.current;
    const newest = log?.lastElementChild;
    if (log && newest instanceof HTMLElement) log.scrollTop = newest.offsetTop - log.offsetTop;
  }, [items]);

  return (
    <div
      ref={logRef}
      role="log"
      aria-label="Questions and answers"
      tabIndex={0}
      className="flex h-112 flex-col gap-6 overflow-y-auto p-4 sm:p-6"
    >
      {items.length === 0 ? (
        <div className="m-auto flex max-w-sm flex-col items-center gap-3 text-center">
          <AssistantIcon />
          <p className="text-title-md">Ask your first question</p>
          <p className="text-body-sm text-muted">
            Type a question below or choose a ready-made one. Every stock answer links to the page
            where you can check it.
          </p>
        </div>
      ) : (
        items.map((item) => (
          <div key={item.id} className="flex flex-col gap-4">
            <p className="ml-auto max-w-md rounded-md bg-primary px-4 py-3 text-body-sm break-words text-on-primary">
              {item.question}
            </p>
            <div className="flex gap-3">
              <AssistantIcon />
              <Answer item={item} dataTime={dataTime} base={base} />
            </div>
          </div>
        ))
      )}
    </div>
  );
}

type TAnswerProps = { item: TConversationItem; dataTime: string; base: string };

function Answer(props: TAnswerProps) {
  const { item, dataTime, base } = props;
  const { text, table, link, source } = item.answer;

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-3">
      <p className="text-body-md break-words whitespace-pre-wrap">{text}</p>
      {table && (
        <div className="rounded-sm border border-hairline">
          <Table>
            <TableHeader>
              <TableRow>
                {table.columns.map((column) => (
                  <TableHead key={column}>{column}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {table.rows.map((row) => (
                <TableRow key={row[0]}>
                  {row.map((cell, index) => (
                    <TableCell key={table.columns[index]}>{cell}</TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
      {source && (
        <p className="text-caption-sm text-muted">
          From {source.documentName} · {source.part}
        </p>
      )}
      {link && (
        <p className="flex flex-wrap gap-x-3 gap-y-1 text-caption-sm text-muted">
          <span>
            Data as of {dataTime}
            {item.isReadyMade && " · ready-made question, answered without AI"}
          </span>
          <Link href={`${base}/${link.segment}`} prefetch={false} className="text-ink underline">
            {link.label}
          </Link>
        </p>
      )}
    </div>
  );
}

function AssistantIcon() {
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-luxe text-canvas">
      <Sparkles className="size-5" aria-hidden="true" />
    </span>
  );
}
