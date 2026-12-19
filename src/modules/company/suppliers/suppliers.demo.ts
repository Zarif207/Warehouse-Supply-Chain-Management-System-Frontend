import type { TSupplier } from "./suppliers.types";

// DEMO DATA: no backend contract exists for suppliers yet. Replace with a module service and hook
// (see .ai/rules/api.md). Never use it in production.
const baseSuppliers: Omit<TSupplier, "supplies" | "owed" | "paid">[] = [
  {
    id: "s-001",
    name: "Fresh Foods Ltd",
    contactPerson: "Rahim Uddin",
    phone: "01711000001",
    email: "orders@freshfoods.example",
    address: "Tongi, Gazipur",
    usesPortal: true,
    openOrders: 2,
    payable: 184000,
  },
  {
    id: "s-002",
    name: "Sweet Bites Biscuits",
    contactPerson: "Nasrin Akter",
    phone: "01711000002",
    email: "sales@sweetbites.example",
    address: "Narayanganj",
    usesPortal: true,
    openOrders: 1,
    payable: 0,
  },
  {
    id: "s-003",
    name: "Pure Drops Water",
    contactPerson: "Kamal Hossain",
    phone: "01711000003",
    email: "",
    address: "Savar, Dhaka",
    usesPortal: false,
    openOrders: 0,
    payable: 42500,
  },
  {
    id: "s-004",
    name: "Steel & Fix Hardware",
    contactPerson: "Jahid Hasan",
    phone: "01711000004",
    email: "jahid@steelfix.example",
    address: "Chattogram",
    usesPortal: false,
    openOrders: 1,
    payable: 96000,
  },
  {
    id: "s-005",
    name: "Comfort Furniture",
    contactPerson: "Mitu Rani",
    phone: "01711000005",
    email: "mitu@comfort.example",
    address: "Mirpur, Dhaka",
    usesPortal: true,
    openOrders: 0,
    payable: 0,
  },
  {
    id: "s-006",
    name: "BrightLite Electric",
    contactPerson: "Sabbir Ahmed",
    phone: "01711000006",
    email: "sabbir@brightlite.example",
    address: "Gulshan, Dhaka",
    usesPortal: true,
    openOrders: 3,
    payable: 310000,
  },
  {
    id: "s-007",
    name: "Golden Grain Mill",
    contactPerson: "Abdul Karim",
    phone: "01711000007",
    email: "",
    address: "Bogura",
    usesPortal: false,
    openOrders: 1,
    payable: 128000,
  },
];

const supplies: Record<string, string> = {
  "s-001": "Fresh produce, dairy",
  "s-002": "Biscuits, snacks",
  "s-003": "Bottled water",
  "s-004": "Bolts, tools, fittings",
  "s-005": "Chairs, shelves",
  "s-006": "Bulbs, cables",
  "s-007": "Rice, flour, sugar",
};

// Demo only: half of what is due was paid already.
export const demoSuppliers: TSupplier[] = baseSuppliers.map((supplier) => {
  const paid =
    supplier.id === "s-005" || supplier.payable === 0 ? 46250 : Math.round(supplier.payable / 2);
  return {
    ...supplier,
    supplies: supplies[supplier.id] ?? "",
    paid,
    owed: supplier.payable + paid,
  };
});

export function getDemoSupplier(id: string) {
  return demoSuppliers.find((supplier) => supplier.id === id);
}
