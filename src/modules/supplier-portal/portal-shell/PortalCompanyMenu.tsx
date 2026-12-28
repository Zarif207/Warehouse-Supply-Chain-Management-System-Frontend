"use client";

import { Check, ChevronsUpDown, LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Link } from "@/components/navigation/Link";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/cn";
import { roleMap } from "@/modules/company/workspace-shell/session-mapper";
import { getStartSegment } from "@/modules/company/workspace-shell/workspace-nav";
import { CompanyMark } from "../CompanyMark";
import { usePortalCompany } from "../portal-company";

// The company the portal shows, and the others this person can open (2.6).
export function PortalCompanyMenu(props: { isCompact?: boolean }) {
  const { isCompact = false } = props;
  const { me, company, companies, chooseCompany, isSwitching } = usePortalCompany();
  const router = useRouter();
  const [isOpen, setOpen] = useState(false);

  const choose = (id: string) => {
    setOpen(false);
    if (id === company.id) return;
    chooseCompany(id);
    // A page about one order belongs to the company that is left.
    router.push("/portal/dashboard");
  };

  return (
    <Popover open={isOpen} onOpenChange={setOpen}>
      <PopoverTrigger
        className={cn(
          "flex min-w-0 cursor-pointer items-center gap-3 text-left",
          isCompact
            ? "rounded-full"
            : "w-full rounded-md border border-hairline p-3 hover:bg-surface-soft",
        )}
      >
        <CompanyMark name={company.name} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-title-sm font-semibold">{company.name}</span>
          <span className="block text-caption-sm text-muted">Buys from you</span>
        </span>
        {isSwitching ? (
          <LoaderCircle className="size-4 shrink-0 animate-spin" aria-hidden="true" />
        ) : (
          <ChevronsUpDown className="size-4 shrink-0 text-muted" aria-hidden="true" />
        )}
      </PopoverTrigger>
      <PopoverContent align="start">
        <p className="px-3 pt-1 pb-2 text-micro text-muted">Companies you sell to</p>
        <ul className="flex flex-col gap-1">
          {companies.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                aria-current={item.id === company.id ? "true" : undefined}
                onClick={() => choose(item.id)}
                className={cn(
                  "flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-sm px-3 text-left hover:bg-surface-soft",
                  item.id === company.id && "bg-primary-soft text-primary-text",
                )}
              >
                <CompanyMark name={item.name} />
                <span className="min-w-0 flex-1 truncate text-body-sm">{item.name}</span>
                <ShowIf condition={item.id === company.id}>
                  <Check className="size-4 shrink-0" aria-hidden="true" />
                </ShowIf>
              </button>
            </li>
          ))}
        </ul>
        <ShowIf condition={me.memberships.length > 0}>
          <p className="px-3 pt-4 pb-2 text-micro text-muted">Your own work</p>
          <ul className="flex flex-col gap-1">
            {me.memberships.map((membership) => (
              <li key={membership.id}>
                <Link
                  href={`/workspace/${membership.company.slug}/${getStartSegment(roleMap[membership.role])}`}
                  prefetch={false}
                  className="flex min-h-12 items-center gap-3 rounded-sm px-3 text-body-sm hover:bg-surface-soft"
                >
                  <CompanyMark name={membership.company.name} />
                  <span className="min-w-0 truncate">{membership.company.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </ShowIf>
      </PopoverContent>
    </Popover>
  );
}
