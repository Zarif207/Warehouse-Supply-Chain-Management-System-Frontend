Purpose: Define the central React/Next performance reference and its precedence.
Read when: Making a React/Next implementation or performance decision.
Precedence: The Vercel skill wins over a conflicting pattern; finish the task and red-flag the conflict.

# Vercel React best practices

- The central skill copy is `.ai/skills/vercel-react-best-practices/SKILL.md`; read it first, then only the relevant files under its `rules/`. Do not load its compiled `AGENTS.md`.
- Precedence: current user instruction, then Vercel skill, then `.ai/rules`, then judgment. When rules do not decide, use the skill, then current Next.js docs; report the source.
- The source skill was last pulled 2026-10-14 and its refresh was due 2026-11-14. Check the date when starting React work; refresh by pull request, never by editing skill files by hand. If overdue, say so in the red flags.
- The skill does not decide rendering strategy, error boundaries, toast behavior or form validation. Use current React/Next/library docs for those APIs.
