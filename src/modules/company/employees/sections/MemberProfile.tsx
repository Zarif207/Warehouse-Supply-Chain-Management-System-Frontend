import { ArrowLeft, Check, Send } from "lucide-react";
import type { ReactNode } from "react";
import { Avatar } from "@/components/Avatar";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { StatusPill } from "@/components/status/StatusPill";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import type { TMember } from "../employees.types";
import {
  abilities,
  approvalLabel,
  lastActiveLabel,
  memberPill,
  memberRoleLabels,
  worksIn,
} from "../member-labels";

type TMemberProfileProps = {
  member: TMember;
  // Back to the list on a phone.
  onBack: () => void;
  // Only the owner, for a person who has not joined.
  onSendNewLink?: () => void;
  onAccess?: () => void;
};

export function MemberProfile(props: TMemberProfileProps) {
  const { member, onBack, onSendNewLink, onAccess } = props;
  const pill = memberPill(member) ?? { label: "Active", tone: "done" as const };
  const since = member.status === "INVITED" ? "invited" : "joined";

  return (
    <div className="flex flex-col gap-6 p-5 sm:p-8">
      <BaseButton variant="soft" size="sm" className="w-fit lg:hidden" onClick={onBack}>
        <ArrowLeft aria-hidden="true" />
        Team
      </BaseButton>
      <div className="flex flex-col gap-4 rounded-md bg-primary-soft p-4 sm:flex-row sm:items-center">
        <Avatar name={member.name} className="size-18 text-display-sm" />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-display-xl break-words">{member.name}</h2>
            <StatusPill tone={pill.tone}>{pill.label}</StatusPill>
          </div>
          <p className="text-body-md break-words text-muted">
            {member.email}, {since} {formatDate(member.createdAt)}
          </p>
        </div>
        {onSendNewLink ? (
          <BaseButton variant="secondary" onClick={onSendNewLink}>
            <Send aria-hidden="true" />
            Send a new link
          </BaseButton>
        ) : null}
      </div>

      <dl className="grid gap-3 sm:grid-cols-3">
        <Figure label="Open tasks" value={formatCount(member.openTasks)} />
        <Figure label="Cash to hand over" value={formatMoney(member.uncollectedCash)} />
        <Figure label="Last active" value={lastActiveLabel(member.lastActiveAt)} />
      </dl>

      <dl className="flex flex-col gap-4">
        <Fact label="Role">{memberRoleLabels[member.role]}</Fact>
        <Fact label="Works in">{worksIn(member)}</Fact>
        <Fact label="Approves purchase orders">{approvalLabel(member)}</Fact>
      </dl>

      <div className="flex flex-wrap justify-end">
        {onAccess && (
          <BaseButton variant="secondary" onClick={onAccess}>
            Member access
          </BaseButton>
        )}
      </div>
      <div className="flex flex-col gap-4 border-t border-hairline-soft pt-6">
        <h3 className="text-title-md">What {member.name.split(" ")[0]} can do</h3>
        <ul className="grid gap-3 sm:grid-cols-2">
          {abilities(member).map((ability) => (
            <li key={ability} className="flex items-center gap-3 text-body-md">
              <Check className="size-4 shrink-0 text-success" aria-hidden="true" />
              {ability}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Figure(props: { label: string; value: string }) {
  const { label, value } = props;
  return (
    <div className="flex flex-col gap-1 rounded-md bg-surface-soft p-4">
      <dt className="text-body-sm text-muted">{label}</dt>
      <dd className="text-display-lg font-bold break-words tabular-nums">{value}</dd>
    </div>
  );
}

function Fact(props: { label: string; children: ReactNode }) {
  const { label, children } = props;
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <dt className="text-body-md text-muted">{label}</dt>
      <dd className="text-right text-title-sm font-semibold">{children}</dd>
    </div>
  );
}

export function MemberProfileSkeleton() {
  return (
    <div className="flex flex-col gap-6 p-5 sm:p-8" aria-busy="true" aria-label="Loading">
      <div className="flex items-center gap-4">
        <Skeleton className="size-18 rounded-full" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-4 w-56" />
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <Skeleton className="h-24" />
        <Skeleton className="h-24" />
        <Skeleton className="h-24" />
      </div>
      <Skeleton className="h-28 w-full" />
    </div>
  );
}
