// Recomputes the progress tables of functional-audit-and-fix-plan.md from its checklist lines.
//   node docs/demo-readiness/update-progress.mjs
// A checklist line looks like: `- [x] PO-DASH-01 · Dashboard loads · PASSED`
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const file = join(dirname(fileURLToPath(import.meta.url)), "functional-audit-and-fix-plan.md");
const text = readFileSync(file, "utf8");

const roles = [
  ["PO", "Platform Owner"],
  ["CO", "Company Owner"],
  ["WM", "Warehouse Manager"],
  ["ST", "Staff"],
  ["SH", "Shop sales"],
  ["SU", "Supplier"],
  ["XW", "Cross-role workflows"],
  ["RG", "Final regression"],
];
const statuses = ["PASSED", "FIXED & VERIFIED", "FAILED", "BLOCKED", "IN PROGRESS", "PENDING"];
const line = /^- \[( |x)\] ([A-Z]+)-[A-Za-z0-9/-]+ · .+ · (PENDING|IN PROGRESS|PASSED|FAILED|FIXED & VERIFIED|BLOCKED)\s*$/;

const counts = Object.fromEntries(
  roles.map(([key]) => [key, Object.fromEntries(statuses.map((s) => [s, 0]))]),
);
for (const raw of text.split("\n")) {
  const match = raw.match(line);
  if (match && counts[match[2]]) counts[match[2]][match[3]] += 1;
}

const row = (name, c) => {
  const total = statuses.reduce((sum, s) => sum + c[s], 0);
  return `| ${name} | ${total} | ${c.PASSED} | ${c["FIXED & VERIFIED"]} | ${c.FAILED} | ${c.BLOCKED} | ${c["IN PROGRESS"]} | ${c.PENDING} |`;
};
const header =
  "| Role | Total | Passed | Fixed & Verified | Failed | Blocked | In progress | Pending |\n|---|---|---|---|---|---|---|---|";
const all = Object.fromEntries(statuses.map((s) => [s, 0]));
for (const [key] of roles) for (const s of statuses) all[s] += counts[key][s];
const done = all.PASSED + all["FIXED & VERIFIED"];
const total = statuses.reduce((sum, s) => sum + all[s], 0);

const replace = (source, name, body) =>
  source.replace(
    new RegExp(`(<!-- PROGRESS:${name}:START -->)[\\s\\S]*?(<!-- PROGRESS:${name}:END -->)`),
    `$1\n${body}\n$2`,
  );

let out = replace(
  text,
  "TOTAL",
  `Verified (passed or fixed & verified): **${done} of ${total}** (${total ? Math.round((done / total) * 100) : 0}%). Failed: ${all.FAILED}. Blocked: ${all.BLOCKED}. Pending/in progress: ${all.PENDING + all["IN PROGRESS"]}.\n\n_Updated ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC_`,
);
out = replace(
  out,
  "ROLES",
  [header, ...roles.map(([key, name]) => row(name, counts[key])), row("**Total**", all)].join("\n"),
);
writeFileSync(file, out);
console.log(`checklist items: ${total}, verified: ${done}, failed: ${all.FAILED}, blocked: ${all.BLOCKED}`);
