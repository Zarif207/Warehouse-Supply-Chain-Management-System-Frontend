import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { connection } from "next/server";
import type { TChoice, TChoices } from "@/modules/demo-ui/choose/choice.types";
import { draftScreens } from "@/modules/demo-ui/choose/screens.data";

// The picks live in the repo, so the plans are written from this file.
const file = path.join(process.cwd(), "docs", "design", "ui-choices.json");
const isOff = process.env.NODE_ENV === "production";

export async function GET() {
  await connection();
  if (isOff) return new Response(null, { status: 404 });
  return Response.json(await readChoices());
}

// Two quick picks must not overwrite each other, so writes wait their turn.
let lastWrite: Promise<unknown> = Promise.resolve();

export async function POST(request: Request) {
  if (isOff) return new Response(null, { status: 404 });
  const body: { id?: unknown; option?: unknown; note?: unknown } = await request.json();
  const screen = draftScreens.find((item) => item.id === body.id);
  const { option, note } = body;
  if (!screen || typeof note !== "string" || note.length > 1000) return invalid();
  if (option !== null && !(typeof option === "number" && screen.options[option - 1])) {
    return invalid();
  }
  const write = lastWrite.then(() => saveChoice(screen.id, { option, note: note.trim() }));
  lastWrite = write.catch(() => undefined);
  await write;
  return Response.json({ isSaved: true });
}

async function saveChoice(id: string, choice: TChoice) {
  const choices = await readChoices();
  if (choice.option === null && choice.note === "") delete choices[id];
  else choices[id] = choice;
  await writeFile(file, `${JSON.stringify(choices, null, 2)}\n`);
}

async function readChoices(): Promise<TChoices> {
  try {
    return JSON.parse(await readFile(file, "utf8")) as TChoices;
  } catch (error) {
    // No file yet means nothing is picked. A broken file must not be overwritten.
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return {};
    throw error;
  }
}

function invalid() {
  return Response.json({ isSaved: false }, { status: 400 });
}
