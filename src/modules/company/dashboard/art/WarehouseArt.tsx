import { PackArt } from "@/components/art/PackArt";
import type { TArtProduct } from "@/components/art/ShopArt";
import { cn } from "@/lib/cn";
import { packKindOf, toneOf } from "@/lib/packArt";

type TWarehouseArtProps = {
  name: string;
  // The goods on the two shelves behind the open door, two packs of each.
  goods: TArtProduct[];
  className?: string;
};

// What fits under the roof: a short first line, and a longer second one where the walls are wide.
const oneLine = 12;
const secondLine = 16;

const clip = (text: string, length: number) =>
  text.length > length ? `${text.slice(0, length - 1).trimEnd()}…` : text;

// A long name goes onto two lines, split between the words so the longer line is as short as it can.
function toSign(name: string) {
  const words = name.trim().split(/\s+/);
  if (name.length <= oneLine || words.length === 1) return [clip(name, secondLine)];
  let lines = [name, ""];
  let longest = name.length;
  for (let at = 1; at < words.length; at += 1) {
    const next = [words.slice(0, at).join(" "), words.slice(at).join(" ")];
    const length = Math.max(next[0].length, next[1].length);
    if (length < longest) {
      lines = next;
      longest = length;
    }
  }
  return [clip(lines[0], oneLine), clip(lines[1], secondLine)];
}

export function WarehouseArt(props: TWarehouseArtProps) {
  const { name, goods, className } = props;
  const packs = goods.slice(0, 4).flatMap((product) => [product, product]);
  const sign = toSign(name);
  const isTall = sign.length > 1;
  // A two-line sign makes the door lower, so the drawing keeps its size.
  const door = isTall ? { top: 56, shelf: 84, upper: 57, lower: 89 } : null;
  const { top, shelf, upper, lower } = door ?? { top: 50, shelf: 81, upper: 53, lower: 87 };

  return (
    <svg viewBox="0 0 180 118" aria-hidden="true" className={cn("h-auto shrink-0", className)}>
      <path d="M0 118V42L90 0l90 42v76z" className="fill-ink" />
      {sign.map((line, index) => (
        <text
          key={index}
          x="90"
          y={isTall ? 33 + index * 17 : 38}
          textAnchor="middle"
          fontSize={line.length > 11 ? 13 : 15}
          fontWeight="700"
          className="fill-canvas"
        >
          {line}
        </text>
      ))}
      <rect x="24" y={top} width="132" height={118 - top} className="fill-canvas" />
      <rect x="24" y={shelf} width="132" height="4" className="fill-ink" />
      {packs.map((product, index) => (
        <svg
          key={index}
          x={30 + (index % 4) * 31}
          y={index < 4 ? upper : lower}
          width="29"
          height={isTall ? 27 : 29}
        >
          <PackArt
            kind={packKindOf(product.name, product.category ?? "")}
            className={cn("size-full", toneOf(product.name).art)}
          />
        </svg>
      ))}
    </svg>
  );
}
