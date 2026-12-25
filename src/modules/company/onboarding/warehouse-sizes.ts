// The four ready sizes of screen 3.2. A size is made of zones, each with racks of equal height.
export type TSizeKey = "shop" | "small" | "medium" | "empty";

type TZonePlan = { name: string; letter: string; racks: number; shelves: number };

export type TWarehouseSize = {
  key: TSizeKey;
  title: string;
  line: string;
  holds: string;
  // Shelves of each rack in the drawing on the card.
  drawing: number[];
  zones: TZonePlan[];
};

const zone = (letter: string, racks: number, shelves: number): TZonePlan => ({
  name: `Zone ${letter}`,
  letter,
  racks,
  shelves,
});

export const warehouseSizes: TWarehouseSize[] = [
  {
    key: "shop",
    title: "Shop store",
    line: "One room",
    holds: "1 rack, 3 shelves",
    drawing: [3],
    zones: [zone("A", 1, 3)],
  },
  {
    key: "small",
    title: "Small",
    line: "A few racks",
    holds: "2 racks, 8 shelves",
    drawing: [4, 4],
    zones: [zone("A", 2, 4)],
  },
  {
    key: "medium",
    title: "Medium",
    line: "Three zones",
    holds: "12 racks, 48 shelves",
    drawing: [4, 4, 4, 4, 4],
    zones: [zone("A", 4, 4), zone("B", 4, 4), zone("C", 4, 4)],
  },
  {
    key: "empty",
    title: "I will do it myself",
    line: "Start empty",
    holds: "Only RCV and Q-01",
    drawing: [1],
    zones: [],
  },
];

export function countShelves(size: TWarehouseSize): number {
  return size.zones.reduce((total, item) => total + item.racks * item.shelves, 0);
}
