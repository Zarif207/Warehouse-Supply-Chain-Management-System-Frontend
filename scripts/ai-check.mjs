import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const failures = [];
const warnings = [];

async function read(relativePath) {
	return readFile(path.join(root, relativePath), "utf8");
}

async function exists(relativePath) {
	try {
		await stat(path.join(root, relativePath));
		return true;
	} catch {
		return false;
	}
}

function lineCount(value) {
	return value.split(/\r?\n/).length - (value.endsWith("\n") ? 1 : 0);
}

function referencedPaths(text) {
	const found = new Set();
	for (const [, inline] of text.matchAll(/`([^`]+)`/g)) {
		for (const raw of inline.split(/\s+/)) {
			const candidate = raw.replace(/^[({[]+|[),.;:}\]]+$/g, "").replace(/[\\/]+$/, "");
			if (candidate.includes("/") || candidate.includes("\\") || candidate === "AGENTS.md") {
				found.add(candidate);
			}
		}
	}
	return [...found];
}

const agents = await read("AGENTS.md");
const agentsLines = lineCount(agents);
if (agentsLines > 80) failures.push(`AGENTS.md has ${agentsLines} lines (limit 80)`);

for (const relativePath of ["AGENTS.md", ".ai/rules/INDEX.md"]) {
	const contents = await read(relativePath);
	for (const reference of referencedPaths(contents)) {
		if (!(await exists(reference))) failures.push(`${relativePath} references missing path ${reference}`);
	}
}

for (const relativePath of ["CLAUDE.md", "GEMINI.md", ".github/copilot-instructions.md"]) {
	if (!(await exists(relativePath))) failures.push(`${relativePath} is missing`);
	else if (!(await read(relativePath)).includes("AGENTS.md")) failures.push(`${relativePath} does not point to AGENTS.md`);
}

const memoryDirectory = path.join(root, ".ai/memory");
const memoryFiles = (await readdir(memoryDirectory)).filter((name) => name.endsWith(".md"));
function isMemoryEntry(value) {
	const [date, scope, rule, reason, ...extra] = value.split(" | ");
	return (
		!extra.length &&
		/^- \d{4}-\d{2}-\d{2}$/.test(date) &&
		/^scope:[a-z0-9_-]+$/.test(scope) &&
		Boolean(rule) &&
		/^why: .+$/.test(reason)
	);
}
for (const name of memoryFiles) {
	const relativePath = path.posix.join(".ai/memory", name);
	const contents = await read(relativePath);
	const lines = contents.split(/\r?\n/);
	for (const [index, value] of lines.entries()) {
		if (!value.trim() || value.trim().startsWith("<!--") || isMemoryEntry(value.trim())) continue;
		failures.push(`${relativePath}:${index + 1} does not match the memory entry format`);
	}
	if (lineCount(contents) > 80) warnings.push(`${relativePath} exceeds 80 lines`);
}

const rulesDirectory = path.join(root, ".ai/rules");
for (const name of (await readdir(rulesDirectory)).filter((entry) => entry.endsWith(".md"))) {
	const relativePath = path.posix.join(".ai/rules", name);
	const { size } = await stat(path.join(root, relativePath));
	if (size > 8 * 1024) warnings.push(`${relativePath} is ${Math.ceil(size / 1024)} KB (over 8 KB)`);
}

console.log(`AI setup check: ${failures.length ? "FAIL" : "PASS"}`);
console.log(`AGENTS.md: ${agentsLines} lines; memory files: ${memoryFiles.length}; rules: ${(await readdir(rulesDirectory)).filter((name) => name.endsWith(".md")).length}`);
for (const warning of warnings) console.log(`WARN: ${warning}`);
for (const failure of failures) console.log(`ERROR: ${failure}`);
if (failures.length) process.exitCode = 1;
