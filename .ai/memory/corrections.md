<!-- Append one line per lasting correction: - YYYY-MM-DD | scope:<area> | <imperative rule> | why: <short reason> -->
- 2026-12-15 | scope:tooling | Check every slash-containing backtick reference, including directories, when validating router paths | why: file-only matching missed absent Next docs
- 2026-12-15 | scope:design | Register every custom `--text-*` token in the `fontSizeTokens` list in `src/lib/cn.ts` when adding one to globals.css | why: tailwind-merge treated `text-display-md` as a color and dropped it next to a text color class
