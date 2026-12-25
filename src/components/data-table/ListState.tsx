import { Fragment, type ReactNode } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Panel } from "@/components/Panel";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { isApiError } from "@/lib/apiError";
import { TableSkeleton } from "./TableSkeleton";

type TListStateProps = {
  query: { isPending: boolean; error: unknown; refetch: () => unknown };
  rows: readonly unknown[];
  children: ReactNode;
  // Shown when there is nothing at all yet.
  empty: ReactNode;
  // With a filter or search on, "nothing matches" replaces `empty`.
  isFiltered?: boolean;
  onClearFilters?: () => void;
  skeleton?: ReactNode;
  // Where a person without permission can go.
  deniedHref: string;
  deniedMessage?: string;
  // For rows that are cards on the grey page: every state then stands on its own panel (R1).
  isFramed?: boolean;
};

// The order of every data area: error or not allowed, loading, empty, rows (UI-21).
export function ListState(props: TListStateProps) {
  const {
    query,
    rows,
    children,
    empty,
    isFiltered = false,
    onClearFilters,
    skeleton = <TableSkeleton />,
    deniedHref,
    deniedMessage,
    isFramed = false,
  } = props;
  const Frame = isFramed ? Panel : Fragment;

  if (query.error) {
    const isDenied = isApiError(query.error) && query.error.kind === "forbidden";
    return (
      <Frame>
        {isDenied ? (
          <AccessDenied backHref={deniedHref} message={deniedMessage} />
        ) : (
          <ErrorState error={query.error} onRetry={() => query.refetch()} />
        )}
      </Frame>
    );
  }

  return (
    <SmoothResizeWrapper>
      <CustomSuspense isLoading={query.isPending} fallback={skeleton}>
        <NoResultFoundWrapper
          data={rows}
          fallback={
            <Frame>
              {isFiltered ? (
                <EmptyState
                  title="Nothing matches"
                  description="Try another word or remove a filter."
                  action={
                    <BaseButton variant="secondary" onClick={onClearFilters}>
                      Clear filters
                    </BaseButton>
                  }
                />
              ) : (
                empty
              )}
            </Frame>
          }
        >
          {children}
        </NoResultFoundWrapper>
      </CustomSuspense>
    </SmoothResizeWrapper>
  );
}
