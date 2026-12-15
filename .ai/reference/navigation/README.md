# Navigation code reference

These files are copied from the architecture source as implementation references. The rules live in `.ai/rules/navigation.md`.

Copy needed files into `src/components/navigation/` on demand, then adapt imports and theme classes. The Link component is the only place in app code that imports `next/link`. This project is English-only; do not add locale-prefix code. If languages are added later, keep prefix handling inside that Link component and one `[lang]` route group.

`RouteLoadingSkeleton.tsx` contains arbitrary Tailwind values from the source; replace them with theme tokens when the theme is built. Verify internal Next imports against the installed version before using them.
