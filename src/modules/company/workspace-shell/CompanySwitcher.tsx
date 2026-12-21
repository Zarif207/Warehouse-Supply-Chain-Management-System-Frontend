"use client";

import { Check, ChevronsUpDown } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { useSwitchCompany } from "@/modules/shared/session/services/session.service.hooks";
import type { TWorkspaceCompany } from "./session-mapper";
import { getInitials } from "./workspace-labels";

type TCompanySwitcherProps = {
  companies: TWorkspaceCompany[];
};

export function CompanySwitcher(props: TCompanySwitcherProps) {
  const { companies } = props;
  const { companySlug } = useParams<{ companySlug: string }>();
  const router = useRouter();
  const { mutate, isPending } = useSwitchCompany();
  const active = companies.find((company) => company.slug === companySlug);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" size="sm" className="max-w-56 min-w-0 shrink justify-between">
          {active && (
            <span
              className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-micro text-on-primary"
              aria-hidden="true"
            >
              {getInitials(active.name)}
            </span>
          )}
          <span className="truncate">{active?.name ?? "Select company"}</span>
          <ChevronsUpDown className="size-4 text-muted" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>Your companies</DropdownMenuLabel>
        {companies.map((company) => (
          <DropdownMenuItem
            key={company.slug}
            disabled={isPending}
            onSelect={() => {
              if (company.slug === companySlug) return;
              // The backend changes the active company; the URL follows only after it agrees.
              mutate(company.id, {
                onSuccess: () => router.push(`/workspace/${company.slug}/dashboard`),
                onError: (error) => toast.error(error.message),
              });
            }}
          >
            <span className="flex-1 truncate">{company.name}</span>
            {company.slug === companySlug && <Check className="size-4" aria-hidden="true" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function CompanySwitcherSkeleton() {
  return <Skeleton className="h-10 w-40" />;
}
