import { useState } from "react";

// Small on purpose while the lists use demo data. The backend page size replaces this.
export const listPageSize = 8;

// Infinite scroll for a list that already has every row: show the first page, then add one page
// each time the user reaches the end. The count starts again when resetKey changes (a new filter).
export function useVisibleCount(resetKey: string, pageSize = listPageSize) {
  const [state, setState] = useState({ count: pageSize, resetKey });
  const count = state.resetKey === resetKey ? state.count : pageSize;

  const showMore = () => setState({ count: count + pageSize, resetKey });

  return { count, showMore };
}
