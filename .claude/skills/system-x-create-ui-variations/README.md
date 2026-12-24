# system-x-create-ui-variations

Design before code. Give an inspiration screenshot, a screenshot of the current UI, or raw thoughts; get one PNG
sheet with 8–12 equally strong variations of that UI in your project's own brand. Pick one, say "lock 4", and it is
saved into the project's design reference with a spec and a single copy-paste prompt for whichever agent implements it.

Works for any project (portfolio, personal, agency, client). No dev server, no npm install: Node 18+ and Chrome/Edge.

```
# render a round (one sheet)
node scripts/render.mjs <root>/source/<section>-variants.mjs [--only 2,5] [--cols 3]
# lock the pick
node scripts/lock.mjs <root>/source/<section>-variants.mjs <n> --note "owner's words"
```

- `SKILL.md` — the workflow and rules Claude follows.
- `templates/variants.example.mjs` — shape of the one file written per round.
- `templates/brand.example.md` — the per-project brand file (written once, reused every round).
