import { X } from "lucide-react";
import { useState } from "react";
import { ChoiceCard } from "@/components/form/ChoiceCard";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/cn";
import type { TPortalOrder } from "../../portal.types";
import type { useAnswerPortalOrder } from "../../services/portal.service.hooks";
import { AnswerPanel } from "./AnswerPanel";
import { SayNoModal } from "./SayNoModal";

const OTHER = "Something else";

type TNoPanelProps = {
  order: TPortalOrder;
  companyName: string;
  answer: ReturnType<typeof useAnswerPortalOrder>;
  isActive: boolean;
  onPick: () => void;
  className?: string;
};

// "No": a reason, then a short question, because it cannot be taken back (18.4).
export function NoPanel(props: TNoPanelProps) {
  const { order, companyName, answer, isActive, onPick, className } = props;
  const [choice, setChoice] = useState("");
  const [words, setWords] = useState("");
  const [isAsking, setAsking] = useState(false);
  const reason = choice === OTHER ? words.trim() : choice;
  const reasons = [
    "Out of stock",
    "The price has changed",
    `We cannot deliver to ${order.deliverTo.name}`,
    OTHER,
  ];

  return (
    <>
      <AnswerPanel
        title="No"
        mark={
          <span className="flex size-14 items-center justify-center rounded-md bg-surface-strong">
            <X className="size-6" aria-hidden="true" />
          </span>
        }
        lead="Because"
        className={cn(isActive && "border-ink ring-1 ring-ink", className)}
        action={
          <BaseButton
            size="lg"
            variant="secondary"
            disabled={!reason || answer.isPending}
            onClick={() => setAsking(true)}
          >
            Say no
          </BaseButton>
        }
      >
        {reasons.map((label) => (
          <ChoiceCard
            key={label}
            type="radio"
            name="decline-reason"
            isChosen={choice === label}
            onChoose={() => {
              setChoice(label);
              onPick();
            }}
            title={label}
          />
        ))}
        <SmoothResizeWrapper>
          <ShowIf condition={choice === OTHER}>
            <div className="flex flex-col gap-2 p-1">
              <Label htmlFor="decline-words" className="font-semibold text-ink">
                Tell {companyName} why
              </Label>
              <Textarea
                id="decline-words"
                value={words}
                maxLength={500}
                onChange={(event) => setWords(event.target.value)}
              />
            </div>
          </ShowIf>
        </SmoothResizeWrapper>
      </AnswerPanel>
      <SayNoModal
        isOpen={isAsking}
        onClose={() => setAsking(false)}
        poNumber={order.poNumber}
        companyName={companyName}
        reason={reason}
        answer={answer}
      />
    </>
  );
}
