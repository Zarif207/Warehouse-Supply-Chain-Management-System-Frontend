import { cn } from "@/lib/cn";
import { formatDayMonth, todayInDhaka } from "@/lib/formatDate";
import type { TCompany } from "../../companies/companies.types";
import type { TPlatformPlan } from "../../plans/plans.types";
import type { TProblemReport } from "../../problem-reports/problem-reports.types";
import type { THealthCheck } from "../../system-health/system-health.types";
import type { TPlatformDashboard } from "../platform-dashboard.types";
import { CompanyStreet } from "./CompanyStreet";

type TOverviewBoardProps = {
  data: TPlatformDashboard;
  companies: TCompany[];
  // Each of these is left out while it is not known.
  plans?: TPlatformPlan[];
  waiting?: { total: number; reports: TProblemReport[] };
  checks?: THealthCheck[];
};

// The pink street with the four figures, and under it what needs the platform owner.
export function OverviewBoard(props: TOverviewBoardProps) {
  const { data, companies, plans, waiting, checks } = props;
  const { plansInUse } = data;
  const inUse: Record<string, number> = plansInUse;
  const paidLine = plans
    ?.map((plan) => `${plan.name} ${inUse[plan.code.toLowerCase()] ?? plan.companyCount ?? 0}`)
    .join(", ");
  const trials = findFirstTrialEnd(companies, plansInUse.trial);

  return (
    <section aria-label="Overview" className="overflow-hidden rounded-md bg-canvas shadow-card">
      <div className="bg-primary text-on-primary">
        <div className="grid grid-cols-2 gap-5 px-4 pt-5.5 sm:px-7 lg:grid-cols-4">
          <Figure
            label="Companies"
            value={data.companies.total}
            hint={`${data.companies.suspended} suspended`}
          />
          <Figure
            label="On free trial"
            value={plansInUse.trial}
            hint={trials ? `First ends ${formatDayMonth(trials.date)}` : undefined}
          />
          <Figure label="Paying" value={plansInUse.starter + plansInUse.business} hint={paidLine} />
          {waiting ? (
            <Figure
              label="Problems waiting"
              value={waiting.total}
              hint={describeSent(waiting.reports)}
            />
          ) : null}
        </div>
        <CompanyStreet companies={companies} />
      </div>

      <div className="flex flex-col sm:flex-row">
        {waiting ? (
          <Fact
            label="To answer"
            value={
              waiting.total === 0
                ? "No report"
                : `${waiting.total} ${waiting.total === 1 ? "report" : "reports"}`
            }
            line={waiting.reports[0]?.subject ?? "Nothing is waiting"}
            needsYou={waiting.total > 0}
          />
        ) : null}
        {trials ? (
          <Fact
            label="Trials ending first"
            value={describeDaysLeft(trials.date)}
            line={`${trials.count} ${trials.count === 1 ? "company" : "companies"} on ${formatDayMonth(trials.date)}`}
          />
        ) : null}
        {checks?.length ? <ServicesFact checks={checks} /> : null}
      </div>
    </section>
  );
}

function Figure(props: { label: string; value: number; hint?: string }) {
  const { label, value, hint } = props;

  return (
    <div className="min-w-0">
      <p className="text-body-sm font-semibold">{label}</p>
      <p className="mt-1.5 text-5xl leading-none font-bold tabular-nums">{value}</p>
      {hint ? <p className="mt-1 text-caption-sm leading-4.5">{hint}</p> : null}
    </div>
  );
}

function ServicesFact(props: { checks: THealthCheck[] }) {
  const { checks } = props;
  const degraded = checks.filter((check) => check.status === "DEGRADED");
  const isFine = degraded.length === 0;

  return (
    <Fact
      label="Services"
      value={isFine ? "All working" : `${degraded.length} with trouble`}
      line={(isFine ? checks : degraded).map((check) => check.name).join(", ")}
      needsYou={!isFine}
    />
  );
}

type TFactProps = { label: string; value: string; line: string; needsYou?: boolean };

function Fact(props: TFactProps) {
  const { label, value, line, needsYou = false } = props;

  return (
    <div className="flex min-w-0 flex-1 items-center gap-3 px-5 py-3.5">
      <span
        aria-hidden="true"
        className={cn(
          "h-11 w-2.5 shrink-0 rounded-full",
          needsYou ? "bg-primary" : "bg-hairline-soft",
        )}
      />
      <div className="min-w-0">
        <p className="text-caption-sm leading-4.5 text-muted">{label}</p>
        <p className="text-fact leading-7">{value}</p>
        <p className="truncate text-caption-sm leading-4.5 text-muted">{line}</p>
      </div>
    </div>
  );
}

const dhakaDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" });

// The nearest trial end and how many companies share that day. Nothing while some companies on
// trial are not among the loaded records, so a later day is never shown as the first.
function findFirstTrialEnd(companies: TCompany[], trialTotal: number) {
  const ends = companies.flatMap((company) =>
    company.subscriptionStatus === "TRIAL" && company.trialEndsAt
      ? [dhakaDate.format(new Date(company.trialEndsAt))]
      : [],
  );
  if (ends.length < trialTotal) return null;
  const today = todayInDhaka();
  const coming = ends.filter((date) => date >= today).sort();
  const [date] = coming;
  if (!date) return null;
  return { date, count: coming.filter((other) => other === date).length };
}

function describeDaysLeft(date: string) {
  const days = Math.round((Date.parse(date) - Date.parse(todayInDhaka())) / 86_400_000);
  if (days === 0) return "Ends today";
  return `${days} ${days === 1 ? "day" : "days"} left`;
}

function describeSent(reports: TProblemReport[]) {
  const latest = reports
    .map((report) => report.createdAt)
    .sort()
    .at(-1);
  if (!latest) return "Nothing is waiting";
  const date = dhakaDate.format(new Date(latest));
  const day = date === todayInDhaka() ? "today" : formatDayMonth(date);
  return reports.length === 1 ? `Sent ${day}` : `Latest sent ${day}`;
}
