import { Check } from "lucide-react";
import { useState } from "react";
import { ChoiceCard } from "@/components/form/ChoiceCard";
import { FormError } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { Calendar } from "@/components/ui/date-input";
import { isApiError } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { formatWeekday, todayInDhaka } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { formatLongDay, piecesOf } from "../../portal-orders";
import type { TPortalOrder } from "../../portal.types";
import type { useAnswerPortalOrder } from "../../services/portal.service.hooks";
import { getPromiseDays } from "../promise-days";
import { AnswerPanel } from "./AnswerPanel";

type TYesPanelProps = {
  order: TPortalOrder;
  answer: ReturnType<typeof useAnswerPortalOrder>;
  isActive: boolean;
  onPick: () => void;
  className?: string;
};

// "Yes": one day, then one button that names it (18.4).
export function YesPanel(props: TYesPanelProps) {
  const { order, answer, isActive, onPick, className } = props;
  const [today] = useState(todayInDhaka);
  const wanted = order.requestedDeliveryDate;
  const days = getPromiseDays(wanted, today);
  // The wanted day is the safe promise; without one the person picks.
  const [choice, setChoice] = useState(wanted && wanted >= today ? wanted : "");
  const [otherDay, setOtherDay] = useState("");
  const day = choice === "other" ? otherDay : choice;
  const isSending = answer.isPending && answer.variables?.kind === "accept";
  const failure =
    answer.variables?.kind === "accept" &&
    answer.error &&
    !(isApiError(answer.error) && answer.error.kind === "conflict")
      ? answer.error.message
      : "";

  const choose = (next: string) => {
    setChoice(next);
    onPick();
  };

  return (
    <AnswerPanel
      title="Yes"
      mark={
        <span className="flex size-14 items-center justify-center rounded-md bg-success text-canvas">
          <Check className="size-6" aria-hidden="true" />
        </span>
      }
      lead={`We bring all ${formatCount(piecesOf(order))} on`}
      className={cn(isActive && "border-success ring-1 ring-success", className)}
      action={
        <>
          <FormError message={failure} />
          <BaseButton
            size="lg"
            disabled={!day || answer.isPending}
            isLoading={isSending}
            onClick={() => answer.mutate({ kind: "accept", promisedDeliveryDate: day })}
          >
            {day ? `Yes, on ${formatLongDay(day)}` : "Pick a day"}
          </BaseButton>
        </>
      }
    >
      {days.map((option) => (
        <ChoiceCard
          key={option.date}
          type="radio"
          name="promised-day"
          isChosen={choice === option.date}
          onChoose={() => choose(option.date)}
          title={formatWeekday(option.date)}
          end={<span className="shrink-0 text-body-sm text-muted">{option.note}</span>}
        />
      ))}
      <ChoiceCard
        type="radio"
        name="promised-day"
        isChosen={choice === "other"}
        onChoose={() => choose("other")}
        title="Another day"
      />
      <SmoothResizeWrapper>
        <ShowIf condition={choice === "other"}>
          <div className="mx-auto w-fit pt-1">
            <Calendar
              selected={otherDay}
              min={today}
              marked={wanted ?? undefined}
              onPick={setOtherDay}
            />
          </div>
        </ShowIf>
      </SmoothResizeWrapper>
    </AnswerPanel>
  );
}
