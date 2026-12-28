"use client";

import { Check, Copy, MessageCircle, MessageSquare } from "lucide-react";
import { useState, type ReactNode } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Button } from "@/components/ui/button";

type TShareLinkProps = {
  url: string;
  // The text WhatsApp and the text message start with; it holds the link.
  message: string;
  // One quiet line under the buttons, such as until when the link works.
  note: ReactNode;
};

// A link the person can hand over themselves: copy it, or open WhatsApp or text messages.
export function ShareLink(props: TShareLinkProps) {
  const { url, message, note } = props;
  const [isCopied, setCopied] = useState(false);
  const text = encodeURIComponent(message);

  const copy = () => {
    navigator.clipboard.writeText(url).then(
      () => setCopied(true),
      () => setCopied(false),
    );
  };

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:rounded-full sm:border sm:border-hairline sm:py-1.5 sm:pr-1.5 sm:pl-5">
        <input
          aria-label="Invitation link"
          readOnly
          value={url}
          onFocus={(event) => event.target.select()}
          className="h-12 w-full min-w-0 truncate rounded-full border border-hairline px-5 text-body-sm sm:h-10 sm:flex-1 sm:border-0 sm:px-0"
        />
        <BaseButton className="sm:h-11" onClick={copy}>
          {isCopied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          {isCopied ? "Copied" : "Copy link"}
        </BaseButton>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Button asChild variant="secondary">
          <a href={`https://wa.me/?text=${text}`} target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" />
            WhatsApp
          </a>
        </Button>
        <Button asChild variant="secondary">
          <a href={`sms:?&body=${text}`}>
            <MessageSquare aria-hidden="true" />
            Text message
          </a>
        </Button>
      </div>
      <p className="text-body-sm text-muted">{note}</p>
    </div>
  );
}
