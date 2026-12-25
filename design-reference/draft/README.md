# Draft screens: how to review

Every screen of StockFlow, drawn four times. Nothing here is a decision. You pick, and a pick is moved out of this folder in a later session.

## Review from a phone

1. Open a group below. Its README lists the screens in the order people meet them.
2. Open a screen's **sheet**. It shows four variations, numbered 1 to 4. Zoom in, the image is large.
3. Screens used on foot in the warehouse have a second sheet, **phone**.
4. Open **notes** only when you need them: what the screen is for, which endpoint feeds what, and the questions I met.
5. Reply with the screen ID and the number, for example `lock WM-14 v2`. You can mix: `WM-14 v2 with the history of v4`.

| Group | Who works there | Flows |
|---|---|---|
| [_shell](_shell) | Everyone. Pick this first, every other screen sits inside it. For example `lock SHELL-0 v1` | |
| [01-company](01-company/README.md) | The owner: sign-up, company, team, settings | F1–F3, F5 |
| [02-warehouse-manager](02-warehouse-manager/README.md) | Sadia: warehouses, products, buying, stock, reports | F4, F7–F9, F18 |
| [03-warehouse-staff](03-warehouse-staff/README.md) | Jamal: receiving, shelves, picking, delivery, counts | F10, F11, F15, F16 |
| [04-suppliers](04-suppliers/README.md) | Supplier records, and the portal Fresh Foods sees | F6, F9 |
| [05-shops](05-shops/README.md) | Shops, orders, invoices and payments | F12–F14, F17 |
| [06-platform-admin](06-platform-admin/README.md) | The StockFlow team | F1, F19 |

## Good to know

- **The shell is an assumption.** Every signed-in screen is drawn inside shell variation 1. If you pick another shell, the screens can be rendered again in it.
- **Signed-out pages come in four frames.** Variation 1 always has the yard, 2 the dark card, 3 the warehouse picture, 4 the light page. One number can hold for all of them.
- **One story.** Fresh Foods sells mango juice to City Traders, and Karim Store buys 20. The same numbers appear on every sheet. Other rows come from `mock-data`.
- **⚠ no endpoint** in the notes means the screen shows something the API cannot give yet. All of them are in [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md).
- [manifest.md](manifest.md) lists every screen. [coverage.md](coverage.md) maps every endpoint and flow. [REPORT.md](REPORT.md) says what was and was not checked.

## How a pick is promoted

In a later session, for each pick:

```bash
node design-reference/draft/_tools/promote.mjs WM-14
node .claude/skills/system-x-create-ui-variations/scripts/lock.mjs design-reference/source/wm-14-follow-and-close-variants.mjs 2
```

The first line copies the spec to `design-reference/source/`. The second is the skill's own lock step: it writes the reference picture, the exact source and `instruction.md` with the prompt for building it.

## Drawing a sheet again

```bash
node design-reference/draft/_tools/build.mjs design-reference/draft/02-warehouse-manager/14-follow-and-close
```

It needs Chrome. It renders the sheets, writes `screen.md` from the notes in `variants.mjs`, and reports text that is cut off or overlaps.
