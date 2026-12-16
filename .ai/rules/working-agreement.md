Purpose: Finish tasks and keep rules, code and memory aligned.
Read when: Every task that writes code or architecture files.
Precedence: The Vercel skill wins over a conflicting pattern; finish the task and red-flag the conflict.

# Working agreement

- Finish the authorized task; do not stop mid-task. A user instruction in the current task overrides a rule; log the correction as directed in `AGENTS.md`.
- Follow the Vercel skill for React/Next performance; if it conflicts with a pattern, finish using the skill and report the conflict.
- End with `🔴 Red flags` for heavy work, rules not followed, clearly better approaches, and conflicts. Keep it concrete and short.
- When changing an architecture fact, find its home in `INDEX.md`, update that file and every dependent reference in the same change, and report what was synced.
- Memory entries are append-only except when a duplicate is updated or an entry is promoted to its home rule. Do not log task-only details or secrets. Promote stable rules or files beyond 80 lines.
- Keep TypeScript `strict` and the configured ESLint rules enabled. Use the scripts actually defined in `package.json`; do not imply that Prettier, Husky, a test runner or CI exists when it is not configured. When a test/CI system is adopted, add a project script and gate lint, build and relevant tests there.
- Keep environment access in the validated config modules in `api.md`; `.env.example` contains safe placeholders only. Never commit credentials or add a dependency without a feature or documented project decision.
