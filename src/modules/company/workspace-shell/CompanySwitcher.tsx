"use client";

import { Check, ChevronsUpDown } from "lucide-react";
import { useParams } from "next/navigation";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { getInitials, type TWorkspaceCompany } from "./workspace-session";

type TCompanySwitcherProps = {
  companies: TWorkspaceCompany[];
};

export function CompanySwitcher(props: TCompanySwitcherProps) {
  const { companies } = props;
  const { companySlug } = useParams<{ companySlug: string }>();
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
          <DropdownMenuItem key={company.slug} asChild>
            <Link href={`/workspace/${company.slug}/dashboard`} prefetch={false}>
              <span className="flex-1 truncate">{company.name}</span>
              {company.slug === companySlug && <Check className="size-4" aria-hidden="true" />}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function CompanySwitcherSkeleton() {
  return <Skeleton className="h-10 w-40" />;
}
