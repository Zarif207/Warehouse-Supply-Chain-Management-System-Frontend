import { Avatar } from "@/components/Avatar";
import { ListState } from "@/components/data-table/ListState";
import { SearchField } from "@/components/data-table/SearchField";
import { EmptyState } from "@/components/EmptyState";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { StatusPill } from "@/components/status/StatusPill";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import type { TMember } from "../employees.types";
import { describePlace, lastActiveLabel, memberPill } from "../member-labels";

type TMemberListProps = {
  query: {
    isPending: boolean;
    error: unknown;
    refetch: () => unknown;
    hasNextPage: boolean;
    isFetchingNextPage: boolean;
    fetchNextPage: () => unknown;
  };
  rows: TMember[];
  search: string;
  selectedId?: string;
  onSearch: (word: string) => void;
  onSelect: (id: string) => void;
  onClear: () => void;
  deniedHref: string;
};

export function MemberList(props: TMemberListProps) {
  const { query, rows, search, selectedId, onSearch, onSelect, onClear, deniedHref } = props;

  return (
    <div className="flex flex-col">
      <div className="border-b border-hairline-soft p-4">
        <SearchField value={search} onSearch={onSearch} placeholder="Search name or email" />
      </div>
      <ListState
        query={query}
        rows={rows}
        isFiltered={search !== ""}
        onClearFilters={onClear}
        skeleton={<MemberRowsSkeleton />}
        deniedHref={deniedHref}
        empty={<EmptyState title="Nobody here yet" />}
      >
        <ul className="divide-y divide-hairline-soft">
          {rows.map((member) => (
            <li key={member.id}>
              <MemberRow
                member={member}
                isSelected={member.id === selectedId}
                onSelect={onSelect}
              />
            </li>
          ))}
        </ul>
        <ShowIf condition={query.hasNextPage}>
          <div className="border-t border-hairline-soft p-4">
            <BaseButton
              variant="secondary"
              className="w-full"
              isLoading={query.isFetchingNextPage}
              onClick={() => query.fetchNextPage()}
            >
              Show more
            </BaseButton>
          </div>
        </ShowIf>
      </ListState>
    </div>
  );
}

type TMemberRowProps = { member: TMember; isSelected: boolean; onSelect: (id: string) => void };

function MemberRow(props: TMemberRowProps) {
  const { member, isSelected, onSelect } = props;
  const pill = memberPill(member);

  return (
    <button
      type="button"
      aria-current={isSelected ? "true" : undefined}
      onClick={() => onSelect(member.id)}
      className={cn(
        "flex w-full cursor-pointer items-center gap-3 border-l-3 px-4 py-3 text-left",
        isSelected
          ? "border-transparent hover:bg-surface-soft lg:border-primary lg:bg-primary-soft"
          : "border-transparent hover:bg-surface-soft",
      )}
    >
      <Avatar name={member.name} className="size-10" />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-title-sm font-semibold">{member.name}</span>
        <span className="truncate text-body-sm text-muted">{describePlace(member)}</span>
      </span>
      {pill ? (
        <StatusPill tone={pill.tone}>{pill.label}</StatusPill>
      ) : (
        <span className="shrink-0 text-body-sm text-muted">
          {lastActiveLabel(member.lastActiveAt)}
        </span>
      )}
    </button>
  );
}

function MemberRowsSkeleton() {
  return (
    <div className="flex flex-col" aria-busy="true" aria-label="Loading the team">
      {Array.from({ length: 10 }, (_, index) => (
        <div key={index} className="flex items-center gap-3 px-4 py-3">
          <Skeleton className="size-10 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-3.5 w-40" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function MemberListSkeleton() {
  return (
    <div className="flex flex-col">
      <div className="border-b border-hairline-soft p-4">
        <Skeleton className="h-12 w-full rounded-full" />
      </div>
      <MemberRowsSkeleton />
    </div>
  );
}
