import { SearchX } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { EmptyState } from "@/components/EmptyState";

type TNoResultFoundWrapperProps = Partial<ComponentProps<typeof EmptyState>> & {
  data: readonly unknown[];
  children: ReactNode;
  // Replaces the whole empty state.
  fallback?: ReactNode;
};

// Wraps a list and shows the shared EmptyState when it has no rows, so no list checks its length.
// A failed request also has no rows: show ErrorState first and render this only without an error.
export function NoResultFoundWrapper(props: TNoResultFoundWrapperProps) {
  const { data, children, fallback, icon = SearchX, title = "No results found", ...rest } = props;
  if (data.length > 0) return children;
  return fallback ?? <EmptyState icon={icon} title={title} {...rest} />;
}
