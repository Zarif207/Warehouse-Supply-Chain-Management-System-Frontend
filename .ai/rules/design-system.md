Purpose: Apply the selected design system consistently through central theme tokens.
Read when: Styling UI, changing Tailwind/theme or using reusable components.
Precedence: The Vercel skill wins over a conflicting pattern; finish the task and red-flag the conflict.

# Design system and UI

- Airbnb is the team's choice; the brand color is red: `primary` `#ee0000`, `primary-active` `#c50000` (hover and pressed) and `primary-soft` `#f7d4d6` (light tints). Read `.ai/PROJECT-CHOICES.md`; do not ask again. Full tokens are in `.ai/reference/design-system/airbnb_design_system.md`.
- The design system defines typography, spacing, rhythm, radii, surfaces, borders and component appearance. Map its tokens once into the Tailwind theme; components use theme classes only.
- Do not use arbitrary bracket values or hard-coded colors in classes. If a needed value is missing, add a theme token rather than inline values. Do not mix another design system's tokens.
- Keep subtle dividers and generous spacing. Use neutral gray surfaces for secondary/utility controls; reserve `primary` for main actions, the logo, links, accents, the focus ring and the progress bar.
- Danger buttons (delete, cancel, block) have a white background with `#c50000` text and border (`bg-canvas text-error-strong border-error-strong`), so they never look like a main action.
- Error colors stay the Vercel values `#ee0000`, `#f7d4d6`, `#c50000`, mapped once as error tokens; see `error-handling.md`. They match the brand red, so an error always has an icon and a clear message.
- The font is Figtree (see `.ai/PROJECT-CHOICES.md`), exposed as the theme's `font-sans`. Load fonts with `next/font`, not a font CDN. Use `next/image` for content images when it can provide sizing and loading optimization; provide dimensions or a stable aspect ratio and meaningful alt text. Apply a theme before hydration if a future theme switch needs persisted client-only state.
- Use shadcn components from `src/components/ui/` directly and style through tokens. Copy reusable UI from `.ai/reference/reusable-components/` only when a feature needs it; read its README and polish it to the theme. Import source files directly, not barrels.
- Every shadcn component added later must import `cn` from `@/lib/cn` (the CLI writes the npm package `cn`) and use our tokens: for example `bg-surface-strong`, never `bg-muted`, because `muted` is a text color.
- Write money with `formatTaka` and `formatTakaShort` from `src/lib/format.ts`; the short style is "৳3.9 lakh", also where an artboard shows "৳3.9L".
- The Tailwind theme lives in `src/app/globals.css`; add missing tokens there.

Source decisions retained: system file as design base; available systems; team selection; system as single source; strict styling; fixed Vercel error colors; shadcn and reusable components.
