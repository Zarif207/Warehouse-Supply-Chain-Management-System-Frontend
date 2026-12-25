import type { ReactNode } from "react";

type TCustomSuspenseProps = {
  // Pass the query's `isPending`, never `isFetching`: a refetch must keep the rows on screen.
  isLoading: boolean;
  // A skeleton with the shape of the content.
  fallback: ReactNode;
  children: ReactNode;
};

// Loading state for data read in the browser with a query hook. Where the child itself suspends,
// use React's <Suspense>. The children are created while loading too, so give lists a default:
// `const rows = query.data?.data ?? []`.
export function CustomSuspense(props: TCustomSuspenseProps) {
  const { isLoading, fallback, children } = props;
  return isLoading ? fallback : children;
}
