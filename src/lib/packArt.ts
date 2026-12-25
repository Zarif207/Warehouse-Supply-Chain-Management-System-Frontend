import type { TPackKind } from "@/components/art/PackArt";

// Which pack and colour stand for a product or a company. There are no photos, so the words decide
// the shape and the name keeps its colour on every screen.
const tones = [
  { art: "text-pack-amber", ground: "bg-pack-amber-soft" },
  { art: "text-pack-orange", ground: "bg-pack-orange-soft" },
  { art: "text-pack-rose", ground: "bg-pack-rose-soft" },
  { art: "text-pack-sky", ground: "bg-pack-sky-soft" },
  { art: "text-pack-green", ground: "bg-pack-green-soft" },
  { art: "text-pack-brown", ground: "bg-pack-brown-soft" },
  { art: "text-pack-red", ground: "bg-pack-red-soft" },
  { art: "text-pack-blue", ground: "bg-pack-blue-soft" },
] as const;

export function toneOf(name: string) {
  let sum = 0;
  for (const character of name) sum = (sum * 31 + character.charCodeAt(0)) % 100_003;
  return tones[sum % tones.length];
}

const kinds: [RegExp, TPackKind][] = [
  [/water|oil|sauce|shampoo|liquid|cleaner|vinegar/, "bottle"],
  [/juice|drink|milk(?! powder)|dairy|lassi|beverage/, "box"],
  [/rice|flour|atta|sugar|salt|dal\b|pulse|grain|lentil/, "sack"],
  [/powder|\btea\b|coffee|\btin\b|\bcan\b|ghee/, "tin"],
  [/soap|\bbar\b/, "bar"],
  [/notebook|book|\bpen\b|paper|stationery/, "book"],
  [/biscuit|chips|snack|noodle|spice|candy|chocolate|crisp/, "pouch"],
  [/care|home|clean/, "bottle"],
];

// The name of the product is read before the name of its category.
export function packKindOf(name: string, category = ""): TPackKind {
  for (const text of [name.toLowerCase(), category.toLowerCase()]) {
    const match = kinds.find(([pattern]) => pattern.test(text));
    if (match) return match[1];
  }
  return "box";
}
