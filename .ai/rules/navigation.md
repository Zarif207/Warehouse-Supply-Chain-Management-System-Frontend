Purpose: Make route navigation predictable and keep prefetch work bounded.
Read when: Adding links, navigation controls, loading boundaries or route cache behavior.
Precedence: The Vercel skill wins over a conflicting pattern; finish the task and red-flag the conflict.

# Navigation

- Every internal link uses the single `src/components/navigation/Link.tsx`; it is the only app file that imports `next/link`. English only, no language prefix. If multi-language is ever needed, the prefix is added inside the one Link component and one `[lang]` route group; nothing else should change.
- `cacheComponents` and `partialPrefetching` are enabled in `next.config.ts`. Default prefetch prepares the reusable app shell; use `prefetch={true}` only for frequent, high-confidence destinations whose URL-specific response contains no tenant records. List/card links can prefetch on hover/focus/touch; clickable rows/buttons use the shared intent hook. Never prefetch server-rendered tenant records.
- Prefetch known post-save destinations on idle after the form mounts. Deduplicate repeated prefetches per mount.
- Give each route group a shape-matching `loading.tsx`; keep runtime reads out of shared layouts. Loading covers navigation, while sections use their own data-area boundary.
- Do not add `experimental.staleTimes` by default; the installed Next docs use Cache Components and Partial Prefetching here. Change cache or prefetch settings only for a measured need and after reading the installed Next docs. Preconnect to the API origin from root layout when the credential mode is confirmed.
- Scroll to top on pathname change; preserve browser back/forward restoration and query-only scroll. A server-record page opts out of full prefetch and calls `router.refresh()` after successful mutations.
- A company switch refreshes route state and clears tenant query cache; logout clears it and ends with hard navigation or refresh. See `multi-tenancy.md`.
- Remove wasted work before adding more prefetch. Measure shell and prefetch cost before dynamically loading optional heavy chrome.
- Navigation copies live in `.ai/reference/navigation/`; adapt paths and theme tokens when they are copied into `src/components/navigation/`.

Source decisions retained: one Link; app-shell prefetch by default; full prefetch only when tenant-safe; other links on intent; post-save idle prefetch; route loading boundaries; preconnect after auth transport is confirmed; scroll reset; avoid server-record full prefetch; remove wasted work; context isolation; keep shell light.
