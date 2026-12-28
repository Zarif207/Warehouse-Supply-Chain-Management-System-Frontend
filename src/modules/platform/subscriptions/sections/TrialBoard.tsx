"use client";

import { useState } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { cn } from "@/lib/cn";
import { todayInDhaka } from "@/lib/formatDate";
import type { TCompany } from "../../companies/companies.types";
import { CompanyHouse } from "../../companies/sections/CompanyHouse";
import {
  dayTitle,
  daysFromToday,
  groupByTrialEnd,
  monthGrid,
  monthTitle,
  nextTrialEnd,
  shiftMonth,
} from "../trial-calendar";
import { PayingCard } from "./PayingCard";

const weekdays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

type TTrialBoardProps = { companies: TCompany[] };
type TPicked = { month: string | null; day: string | null };

export function TrialBoard(props: TTrialBoardProps) {
  const { companies } = props;
  const [today] = useState(todayInDhaka);
  // Null until the owner moves: the calendar then follows the next trial end.
  const [picked, setPicked] = useState<TPicked>({ month: null, day: null });

  const endings = groupByTrialEnd(companies);
  const endingDays = [...endings.keys()].toSorted();
  const month = picked.month ?? (nextTrialEnd(endingDays, today) ?? today).slice(0, 7);
  const inMonth = endingDays.filter((day) => day.startsWith(month));
  const selected =
    inMonth.find((day) => day === picked.day) ?? nextTrialEnd(inMonth, today) ?? inMonth[0];

  return (
    <div className="grid items-start gap-4 lg:grid-cols-9">
      <Calendar
        month={month}
        endings={endings}
        selected={selected}
        onMonth={(step) => setPicked({ month: shiftMonth(month, step), day: null })}
        onDay={(day) => setPicked({ month, day })}
      />
      <div className="flex min-w-0 flex-col gap-3 lg:col-span-4">
        <EndingList month={month} day={selected} today={today} endings={endings} />
        <PayingCard companies={companies} />
      </div>
    </div>
  );
}

type TCalendarProps = {
  month: string;
  endings: Map<string, TCompany[]>;
  selected: string | undefined;
  onMonth: (step: number) => void;
  onDay: (day: string) => void;
};

function Calendar(props: TCalendarProps) {
  const { month, endings, selected, onMonth, onDay } = props;
  const { blanks, days } = monthGrid(month);

  return (
    <section className="min-w-0 rounded-md bg-canvas p-3 shadow-card sm:p-5 lg:col-span-5">
      <header className="mb-3.5 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold" aria-live="polite">
          {monthTitle(month)}
        </h2>
        <div className="flex gap-3">
          <BaseButton
            variant="secondary"
            size="sm"
            className="h-8 border-hairline px-3.5 text-caption-sm"
            onClick={() => onMonth(-1)}
          >
            Earlier
          </BaseButton>
          <BaseButton
            variant="secondary"
            size="sm"
            className="h-8 border-hairline px-3.5 text-caption-sm"
            onClick={() => onMonth(1)}
          >
            Later
          </BaseButton>
        </div>
      </header>
      <SmoothResizeWrapper>
        <div className="grid grid-cols-7 gap-1 text-center sm:gap-1.5">
          {weekdays.map((weekday) => (
            <span key={weekday} className="text-caption-sm font-semibold text-muted">
              {weekday}
            </span>
          ))}
          {Array.from({ length: blanks }, (_, index) => (
            <span key={index} />
          ))}
          {days.map((day) => (
            <DayCell
              key={day}
              day={day}
              count={endings.get(day)?.length ?? 0}
              isSelected={day === selected}
              onSelect={() => onDay(day)}
            />
          ))}
        </div>
      </SmoothResizeWrapper>
    </section>
  );
}

type TDayCellProps = { day: string; count: number; isSelected: boolean; onSelect: () => void };

function DayCell(props: TDayCellProps) {
  const { day, count, isSelected, onSelect } = props;
  const number = Number(day.slice(8));
  const shape = "flex h-11 flex-col items-center justify-center gap-1 rounded-sm sm:h-15.5";

  if (count === 0) {
    return (
      <span className={cn(shape, "bg-surface-soft")}>
        <b className="font-semibold">{number}</b>
      </span>
    );
  }

  const ending = count === 1 ? "trial ends" : "trials end";
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      aria-label={`${dayTitle(day)}, ${count} ${ending}`}
      onClick={onSelect}
      className={cn(
        shape,
        isSelected ? "bg-primary text-on-primary" : "bg-primary-soft text-primary-text",
      )}
    >
      <b className="font-semibold">{number}</b>
      <span className="text-xs leading-none">
        {count}
        <span className="hidden sm:inline"> {ending}</span>
      </span>
    </button>
  );
}

type TEndingListProps = {
  month: string;
  day: string | undefined;
  today: string;
  endings: Map<string, TCompany[]>;
};

function EndingList(props: TEndingListProps) {
  const { month, day, today, endings } = props;

  return (
    <section className="rounded-md bg-canvas p-5 shadow-card" aria-live="polite">
      <SmoothResizeWrapper>
        <header className={cn(day && "mb-3.5")}>
          <h2 className="text-lg font-semibold">
            {day ? `Ending on ${dayTitle(day)}` : `No trial ends in ${monthTitle(month)}`}
          </h2>
          <p className="text-caption-sm text-muted">
            {day ? daysFromToday(day, today) : "Use Earlier or Later to see another month."}
          </p>
        </header>
        <ul>
          {(day ? (endings.get(day) ?? []) : []).map((company) => (
            <EndingRow key={company.id} company={company} />
          ))}
        </ul>
      </SmoothResizeWrapper>
    </section>
  );
}

function EndingRow(props: { company: TCompany }) {
  const { company } = props;
  const onTrial = company.subscriptionStatus === "TRIAL";
  const suspended = company.status === "SUSPENDED";

  return (
    <li className="flex items-center gap-3 border-t border-hairline-soft py-3.5">
      <CompanyHouse
        warehouses={company.warehousesUsed}
        suspended={suspended}
        className="h-10.25 w-18.5 shrink-0"
      />
      <div className="min-w-0 flex-1">
        <b className="block truncate font-semibold">{company.name}</b>
        <p className="truncate text-caption-sm text-muted">{company.owner.name}</p>
      </div>
      <ShowIf condition={suspended}>
        <span className="rounded-full bg-surface-strong px-2.5 py-0.5 text-xs font-semibold">
          Suspended
        </span>
      </ShowIf>
      <span
        className={cn(
          "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold",
          onTrial ? "bg-primary-soft text-primary-text" : "bg-surface-strong",
        )}
      >
        {onTrial ? "Free trial" : "Trial ended"}
      </span>
    </li>
  );
}
