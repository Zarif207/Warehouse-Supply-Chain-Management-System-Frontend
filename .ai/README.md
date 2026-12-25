# AI setup for teammates

## Start a session
1. Open this repo and let your coding agent read `AGENTS.md`.
2. Use its router to open only the rules needed for your task; search memory with the relevant `scope:<area>` before coding.
3. Follow the shared architecture in `.ai/`; do not copy rules into tool-specific folders. `CLAUDE.md`, `GEMINI.md` and `.github/copilot-instructions.md` only point to `AGENTS.md`; Codex and Cursor read it directly.

## Log a correction
When the user corrects a pattern or makes a lasting decision, search the matching file under `.ai/memory/` for duplicates, then append one line in the required format. Promote stable rules to their home file when needed.

## Check the setup
Run `npm run ai:check` after changing `AGENTS.md`, rules or memory. The check uses Node built-ins and needs no install.

Read `.ai/domain.md` for warehouse terms and workflows. Reference copies under `.ai/reference/` are never compiled; copy a component into `src/components/reusable-components/` only when a feature needs it, and follow its README.
