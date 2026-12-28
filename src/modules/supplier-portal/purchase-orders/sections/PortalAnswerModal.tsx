"use client";

import { useState } from "react";
import { TruckMark } from "@/components/art/TruckMark";
import { ChoiceCard } from "@/components/form/ChoiceCard";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Link } from "@/components/navigation/Link";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { Calendar } from "@/components/ui/date-input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { todayInDhaka, formatWeekday } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { PackBox } from "../../PackBox";
import { ProductArt } from "../../ProductArt";
import { piecesOf, formatDayName, formatLongDay } from "../../portal-orders";
import type { TPortalOrder } from "../../portal.types";
import { useAnswerPortalOrder } from "../../services/portal.service.hooks";
import { getPromiseDays } from "../promise-days";
import { PromiseDayCard } from "./PromiseDayCard";

export type TPortalAnswerChoice = "yes" | "no";
type TProps = {
  order: TPortalOrder;
  choice: TPortalAnswerChoice;
  companyName: string;
  onClose: () => void;
};

export function PortalAnswerModal(props: TProps) {
  const { order, choice, companyName, onClose } = props;
  return (
    <MultipageModal open onOpenChange={(open) => !open && onClose()} initialPageId="ask">
      <MultipageModal.Page
        id="ask"
        size="lg"
        title={`Say ${choice} to ${order.poNumber}?`}
        description={
          choice === "yes"
            ? `${formatCount(piecesOf(order))} pieces, ${formatMoney(order.totalAmount)}, to ${order.deliverTo.name}`
            : `This cannot be taken back. ${companyName} will see your reason.`
        }
      >
        <Question {...props} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}
function Question(props: TProps) {
  const { order, choice, companyName } = props;
  const { close, goTo } = useMultipageModalSelector();
  const answer = useAnswerPortalOrder(order.id);
  const [today] = useState(todayInDhaka);
  const wanted = order.requestedDeliveryDate;
  const days = getPromiseDays(wanted, today);
  const [selectedDay, setSelectedDay] = useState(wanted && wanted >= today ? wanted : "");
  const [otherDay, setOtherDay] = useState("");
  const [reasonChoice, setReasonChoice] = useState("");
  const [reason, setReason] = useState("");
  const day = selectedDay === "other" ? otherDay : selectedDay;
  const yes = choice === "yes";
  const reasons = [
    "Out of stock",
    "The price has changed",
    `We cannot deliver to ${order.deliverTo.name}`,
    "Something else",
  ];
  const declineReason = reasonChoice === "Something else" ? reason.trim() : reasonChoice;
  const ready = yes ? Boolean(day && day >= today) : Boolean(declineReason);
  const send = async () => {
    if (!ready) return;
    try {
      await answer.mutateAsync(
        yes
          ? { kind: "accept", promisedDeliveryDate: day }
          : { kind: "decline", reason: declineReason },
      );
      goTo(MODAL_KEYS.success, {
        title: yes ? `You said yes to ${order.poNumber}` : `You said no to ${order.poNumber}`,
        message: yes
          ? `You promised ${formatWeekday(day)}. ${companyName} sees it now.`
          : `${companyName} sees your reason: ${declineReason}`,
        actions: (
          <>
            <BaseButton variant="secondary" onClick={close}>
              Close
            </BaseButton>
            <BaseButton asChild>
              <Link href={`/portal/purchase-orders/${order.id}`} onClick={close}>
                Open order
              </Link>
            </BaseButton>
          </>
        ),
      });
    } catch (error) {
      goTo(MODAL_KEYS.error, {
        message: error instanceof Error ? error.message : "Nothing was saved. Please try again.",
      });
    }
  };
  return (
    <>
      {yes ? (
        <div className="bg-primary text-on-primary">
          <div className="flex items-end justify-between gap-3 p-6">
            <div>
              <p>We bring it on</p>
              <p className="text-3xl font-semibold">
                {day ? formatLongDay(day) : "Pick a day"}{" "}
                <span className="text-body-md">all {formatCount(piecesOf(order))} pieces</span>
              </p>
            </div>
            <div className="flex shrink-0 items-end gap-4">
              <TruckMark
                first="fill-canvas"
                second="fill-ink"
                wheel="stroke-ink"
                className="hidden w-32 sm:block"
              />
              <PackBox
                names={order.items.map((line) => line.product.name)}
                className="hidden md:grid"
              />
            </div>
          </div>
          <div className="road h-4" />
        </div>
      ) : null}
      <MultipageModal.Body className="gap-4">
        {yes ? (
          <>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {days.map((option) => (
                <PromiseDayCard
                  key={option.date}
                  label={formatDayName(option.date)}
                  day={formatLongDay(option.date)}
                  note={option.note}
                  isChosen={selectedDay === option.date}
                  onChoose={() => setSelectedDay(option.date)}
                />
              ))}
              <PromiseDayCard
                label="Another day"
                day={otherDay ? formatLongDay(otherDay) : "Pick one"}
                note="From today"
                isChosen={selectedDay === "other"}
                onChoose={() => setSelectedDay("other")}
              />
            </div>
            {selectedDay === "other" ? (
              <div className="mx-auto w-full max-w-sm">
                <Calendar
                  selected={otherDay}
                  min={today}
                  marked={wanted ?? undefined}
                  onPick={setOtherDay}
                />
              </div>
            ) : null}
          </>
        ) : (
          <>
            <div className="flex flex-wrap gap-4">
              {order.items.map((line) => (
                <div key={line.id} className="flex items-center gap-2 text-body-sm">
                  <ProductArt name={line.product.name} />
                  <span>
                    {formatCount(line.quantityOrdered)} {line.product.name}
                  </span>
                </div>
              ))}
            </div>
            <h3 className="font-semibold">Because</h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {reasons.map((item) => (
                <ChoiceCard
                  key={item}
                  type="radio"
                  name="decline-reason"
                  isChosen={reasonChoice === item}
                  onChoose={() => setReasonChoice(item)}
                  title={item}
                />
              ))}
            </div>
            {reasonChoice === "Something else" ? (
              <>
                <Label htmlFor="portal-reason">Tell {companyName} why</Label>
                <Textarea
                  placeholder="Write a short reason"
                  id="portal-reason"
                  value={reason}
                  onChange={(event) => setReason(event.target.value)}
                  maxLength={500}
                  rows={3}
                />
              </>
            ) : null}
          </>
        )}
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={close}>
          Go back
        </BaseButton>
        <BaseButton
          variant={yes ? "primary" : "danger"}
          disabled={!ready}
          isLoading={answer.isPending}
          onClick={send}
        >
          {yes ? (day ? `Yes, on ${formatLongDay(day)}` : "Pick a day") : "Say no"}
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
