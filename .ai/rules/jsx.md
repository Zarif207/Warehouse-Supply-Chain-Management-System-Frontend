Purpose: Keep screen and component composition readable and fast.
Read when: Writing or changing JSX, screens, props or loading UI.
Precedence: The Vercel skill wins over a conflicting pattern; finish the task and red-flag the conflict.

# JSX and component shape

## Screen composition
- Server Components are the default. Add a Client Component only for browser state, event handlers, effects or a client-only dependency; keep the client boundary as small as practical.
- Keep `app/**/page.tsx` thin: read route params and render one module home layout. Put composition in `<Page>HomeLayout.tsx` at the module root.
- The home layout composes sections and providers; it does not await data. Fetch signed-in reads in browser hooks. A measured first-HTML requirement is the only server-read exception; see `api.md`.
- Pass only required identifiers or small serializable props. Do not pass tenant records through multiple layers or drill shared state through a deep tree.
- Providers wire context and children; put state/logic in a context helper. Expose raw backend fields, not transformed records. Use field selectors for consumers that need only a few values.

## Component files and props
- Use `type T<Name>Props = { ... }` above the component. Accept `props`, then destructure on the first body line.
- Prepare derived values before `return`; keep JSX declarative and shallow. Make components dumb; move reusable calculations to a named helper at the bottom of the same file.
- Keep small, related components vertically below their parent in one file. Give a component its own file when reused or when it has its own data, flow, form, or substantial UI group. Group growing components in sibling folders; do not create a file for every tag or nest folders indefinitely.
- Use compound components when parts form one cohesive API and are used together, not just to claim reusability.
- Define components at module scope. Avoid inline component declarations and unnecessary memoization.
- Use `@/` imports directly from files. No app-code barrel files. Keep each module's home layout, provider, service and sections together.
- Route text through the app's message helper when available. Do not add translation infrastructure to this English-only app.
- Use semantic HTML, visible labels, keyboard-operable controls, managed focus for dialogs, and responsive layouts. Reusable mechanics belong in shared UI; workflow-specific forms, tables and dialogs stay with their domain module.

## Rendering and state
- Render static frame, headings and controls immediately. Put a shape-matching loading boundary only around the data area; keep the previous result during filter updates. Empty and error states stay distinct and local to the failing section.
- Pagination uses the shared infinite-scroll pattern: the list owns one provider/renderer, appends the next page, and shows one shape-matching skeleton for incoming rows. Keep headings and filters visible; do not replace the whole page during pagination.
- Prefer React Suspense where data suspends. Do not add mount checks that force a client-only skeleton or flash after hydration.
- Use `ShowIf` for conditional JSX and the other mandatory components listed in `AGENTS.md`. Pass `ShowIf` a real boolean, and use a ternary to choose between two views. Avoid nested ternaries and guard nullable reads or return early. Use `<Activity>` for expensive hidden panels whose state should survive.
- Use a real error boundary for render failures; queries must throw/reset through the query library for the boundary to catch them. See `error-handling.md`.
- Heavy modal pages/widgets load on demand and preload on hover/focus. Keep markup and behavior unchanged in performance-only edits.

Source decisions retained: route page thin; home layout composes; providers wire; home layout does not await; prop and component shape; compounds; data-area loading; modal flows; direct imports; one global providers component; section file/folder; explicit conditional rendering.
