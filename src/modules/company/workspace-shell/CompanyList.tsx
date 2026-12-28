"use client";

import { Check, ClipboardList, LoaderCircle, LogOut, Plus, Search, Settings } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Link } from "@/components/navigation/Link";
import { StatusPill } from "@/components/status/StatusPill";
import { cn } from "@/lib/cn";
import { useSignOut } from "@/modules/shared/session/services/session.service.hooks";
import type { TMembership } from "@/types/session/me.types";
import { roleMap } from "./session-mapper";
import { useCompanySwitch } from "./useCompanySwitch";
import { getInitials, roleLabels } from "./workspace-labels";
import { useWorkspaceSession } from "./WorkspaceSessionProvider";

const SEARCH_FROM = 8;

// The company menu (2.6): every membership, the companies a supplier serves, and the two actions.
export function CompanyList() {
  const { me, activeCompany, role } = useWorkspaceSession();
  const switcher = useCompanySwitch();
  const signOut = useSignOut();
  const [word, setWord] = useState("");

  const needle = word.trim().toLowerCase();
  const memberships = me.memberships.filter((item) =>
    item.company.name.toLowerCase().includes(needle),
  );

  const choose = (membership: TMembership) => {
    const { id, slug } = membership.company;
    if (id === activeCompany.id || switcher.isPending) return;
    switcher.mutate(
      { companyId: id, slug, role: roleMap[membership.role] },
      { onError: (error) => toast.error(error.message) },
    );
  };

  return (
    <div className="flex flex-col gap-1">
      {me.memberships.length >= SEARCH_FROM ? (
        <label className="mb-1 flex h-12 items-center gap-2 rounded-full border border-hairline px-4 focus-within:border-primary">
          <Search className="size-4 text-muted" aria-hidden="true" />
          <input
            aria-label="Find a company"
            placeholder="Find a company"
            value={word}
            onChange={(event) => setWord(event.target.value)}
            onKeyDown={(event) => event.stopPropagation()}
            className="min-w-0 flex-1 bg-transparent text-body-sm outline-none focus-visible:outline-none"
          />
        </label>
      ) : null}

      <ul className="flex flex-col gap-1">
        {memberships.map((membership) => {
          const { id, name, status } = membership.company;
          const isCurrent = id === activeCompany.id;
          const isPaused = status === "SUSPENDED";
          const isBusy = switcher.isPending && switcher.variables?.companyId === id;
          const places = membership.warehouses.map((warehouse) => warehouse.name).join(", ");

          return (
            <li key={id}>
              <button
                type="button"
                disabled={isPaused && !isCurrent}
                aria-current={isCurrent ? "true" : undefined}
                onClick={() => choose(membership)}
                className={cn(
                  "flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-sm px-3 py-2 text-left hover:bg-surface-soft disabled:cursor-not-allowed disabled:opacity-60",
                  isCurrent && "bg-primary-soft text-primary-text",
                )}
              >
                <Letters name={name} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-caption font-semibold">{name}</span>
                  <span className="block truncate text-caption-sm text-muted">
                    {roleLabels[roleMap[membership.role]]}
                    {places ? ` · ${places}` : ""}
                  </span>
                </span>
                {isPaused ? <StatusPill tone="neutral">Paused</StatusPill> : null}
                {isBusy ? (
                  <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                ) : null}
                {isCurrent ? (
                  <Check className="size-4 shrink-0 text-primary-text" aria-hidden="true" />
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>

      {me.supplierCompanies.length > 0 ? (
        <>
          <p className="px-3 pt-3 text-micro text-muted">You supply</p>
          <ul className="flex flex-col gap-1">
            {me.supplierCompanies.map((company) => (
              <li key={company.id}>
                <Link
                  href="/portal/dashboard"
                  prefetch={false}
                  className="flex min-h-12 items-center gap-3 rounded-sm px-3 py-2 hover:bg-surface-soft"
                >
                  <Letters name={company.name} />
                  <span className="truncate text-caption font-semibold">{company.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : null}

      <div className="mt-2 flex flex-col gap-1 border-t border-hairline-soft pt-2">
        {role === "owner" && (
          <Link href={`/workspace/${activeCompany.slug}/settings`} className={actionRow}>
            <Settings className="size-4" aria-hidden="true" />
            Company settings
          </Link>
        )}
        {role !== "staff" && (
          <Link href={`/workspace/${activeCompany.slug}/opening-balances`} className={actionRow}>
            <ClipboardList className="size-4" aria-hidden="true" />
            Opening stock and dues
          </Link>
        )}
        <Link href="/register-company?new=1" prefetch={false} className={actionRow}>
          <Plus className="size-4" aria-hidden="true" />
          Start your own company
        </Link>
        <button type="button" onClick={() => signOut.mutate()} className={actionRow}>
          <LogOut className="size-4" aria-hidden="true" />
          {signOut.isPending ? "Logging out…" : "Log out"}
        </button>
      </div>
    </div>
  );
}

const actionRow =
  "flex h-11 w-full cursor-pointer items-center gap-3 rounded-sm px-3 text-left text-body-sm font-medium hover:bg-surface-soft";

function Letters(props: { name: string }) {
  return (
    <span
      className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-strong text-micro"
      aria-hidden="true"
    >
      {getInitials(props.name)}
    </span>
  );
}
