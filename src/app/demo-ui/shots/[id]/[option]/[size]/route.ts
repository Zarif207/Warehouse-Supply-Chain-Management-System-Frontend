import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { draftScreens } from "@/modules/demo-ui/choose/screens.data";

const drafts = path.join(process.cwd(), "design-reference", "draft");
// Where each drawing sits on its sheet, in pixels.
const desktop = { left: 96, top: 288, width: 1806, height: 1128, stepX: 1842, stepY: 1232 };
const phone = { left: 96, top: 288, width: 884, height: 1914, stepX: 920, stepY: 0 };

// One drawing cut out of a draft sheet. Development only, like the page that shows it.
export async function GET(
  _request: Request,
  { params }: RouteContext<"/demo-ui/shots/[id]/[option]/[size]">,
) {
  const { id, option, size } = await params;
  const screen = draftScreens.find((item) => item.id === id);
  const index = Number(option) - 1;
  const isPhone = size === "phone";
  if (process.env.NODE_ENV === "production" || !screen?.options[index]) return notFound();
  if (isPhone && !screen.hasPhone) return notFound();

  const frame = isPhone ? phone : desktop;
  const columns = isPhone ? 4 : 2;
  const sheet = isPhone ? "sheet-mobile.png" : "sheet.png";
  const picture = sharp(await readFile(path.join(drafts, screen.folder, sheet))).extract({
    left: frame.left + (index % columns) * frame.stepX,
    top: frame.top + Math.floor(index / columns) * frame.stepY,
    width: frame.width,
    height: frame.height,
  });
  if (size === "small") picture.resize({ width: 1000 });
  const body = await picture.webp({ quality: 88 }).toBuffer();
  return new Response(new Uint8Array(body), {
    headers: { "Content-Type": "image/webp", "Cache-Control": "private, max-age=86400" },
  });
}

function notFound() {
  return new Response(null, { status: 404 });
}
