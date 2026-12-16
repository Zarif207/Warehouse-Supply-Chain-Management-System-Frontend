import type { TRack, TShelfState, TWarehouse } from "./warehouses.types";

// DEMO DATA: no backend contract exists for warehouses yet. Replace with a module service and hook
// (see .ai/rules/api.md). Never use it in production.
function rack(code: string, states: TShelfState[]): TRack {
  return {
    id: `rack-${code}`,
    code,
    shelves: states.map((state, index) => ({
      id: `shelf-${code}-${index + 1}`,
      code: `${code}-${String(index + 1).padStart(2, "0")}`,
      state,
      pieces: state === "empty" ? 0 : 24 * ((index % 5) + 1),
    })),
  };
}

const baseWarehouses: Omit<TWarehouse, "stockValue" | "staffOnShift">[] = [
  {
    id: "w-dhaka",
    name: "Dhaka Main Warehouse",
    city: "Dhaka",
    address: "Plot 12, Tejgaon Industrial Area",
    managers: ["Imran Hossain"],
    hasDetails: true,
    zones: [
      {
        id: "z-ambient",
        name: "Ambient goods",
        racks: [
          rack("A-01", [
            "in-use",
            "in-use",
            "expiring",
            "in-use",
            "empty",
            "in-use",
            "in-use",
            "empty",
          ]),
          rack("A-02", [
            "in-use",
            "blocked",
            "in-use",
            "in-use",
            "in-use",
            "empty",
            "expiring",
            "in-use",
          ]),
        ],
      },
      {
        id: "z-cold",
        name: "Cold room",
        racks: [rack("C-01", ["in-use", "expiring", "in-use", "empty", "empty", "in-use"])],
      },
      {
        id: "z-hardware",
        name: "Hardware",
        racks: [rack("H-01", ["in-use", "in-use", "empty", "in-use", "empty", "empty"])],
      },
    ],
  },
  {
    id: "w-ctg",
    name: "Chattogram Warehouse",
    city: "Chattogram",
    address: "Kalurghat Heavy Industrial Area",
    managers: ["Rafiq Ahmed", "Salma Begum"],
    hasDetails: true,
    zones: [
      {
        id: "z-main",
        name: "Main hall",
        racks: [
          rack("M-01", ["in-use", "in-use", "in-use", "empty", "in-use", "expiring"]),
          rack("M-02", ["empty", "empty", "in-use", "in-use", "empty", "empty"]),
        ],
      },
    ],
  },
  {
    id: "w-sylhet",
    name: "Sylhet Warehouse",
    city: "Sylhet",
    address: "Mirabazar Road",
    managers: ["Tanvir Alam"],
    hasDetails: true,
    zones: [
      {
        id: "z-sylhet",
        name: "Main hall",
        racks: [rack("S-01", ["in-use", "empty", "empty", "in-use"])],
      },
    ],
  },
];

const figures: Record<string, { stockValue: number; staffOnShift: number }> = {
  "w-dhaka": { stockValue: 3120000, staffOnShift: 6 },
  "w-ctg": { stockValue: 1740000, staffOnShift: 3 },
  "w-sylhet": { stockValue: 620000, staffOnShift: 2 },
};

export const demoWarehouses: TWarehouse[] = baseWarehouses.map((warehouse) => ({
  ...warehouse,
  ...(figures[warehouse.id] ?? { stockValue: 0, staffOnShift: 0 }),
}));

export function getDemoWarehouse(id: string) {
  return demoWarehouses.find((warehouse) => warehouse.id === id);
}
