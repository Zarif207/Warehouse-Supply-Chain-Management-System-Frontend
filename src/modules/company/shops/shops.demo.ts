import type { TShop } from "./shops.types";

// DEMO DATA: no backend contract exists for shops yet. Replace with a module service and hook
// (see .ai/rules/api.md). Never use it in production.
const baseShops: Omit<TShop, "salesRep" | "oldestUnpaidDays">[] = [
  {
    id: "c-001",
    name: "Karim Store",
    contactPerson: "Karim Mia",
    phone: "01811000001",
    email: "",
    area: "Mirpur 10",
    creditLimit: 50000,
    paymentDays: 15,
    due: 1260,
    balance: 0,
  },
  {
    id: "c-002",
    name: "Rahman Grocery",
    contactPerson: "Abdur Rahman",
    phone: "01811000002",
    email: "rahman@shop.example",
    area: "Uttara",
    creditLimit: 80000,
    paymentDays: 15,
    due: 64500,
    balance: 0,
  },
  {
    id: "c-003",
    name: "City Mart",
    contactPerson: "Shafiq Islam",
    phone: "01811000003",
    email: "citymart@shop.example",
    area: "Dhanmondi",
    creditLimit: 200000,
    paymentDays: 30,
    due: 215000,
    balance: 0,
  },
  {
    id: "c-004",
    name: "Noor Variety Store",
    contactPerson: "Noor Jahan",
    phone: "01811000004",
    email: "",
    area: "Mohammadpur",
    creditLimit: 30000,
    paymentDays: 7,
    due: 0,
    balance: 2400,
  },
  {
    id: "c-005",
    name: "Happy Corner",
    contactPerson: "Tania Sultana",
    phone: "01811000005",
    email: "",
    area: "Banani",
    creditLimit: 40000,
    paymentDays: 15,
    due: 12000,
    balance: 0,
  },
  {
    id: "c-006",
    name: "Bismillah Traders",
    contactPerson: "Yusuf Ali",
    phone: "01811000006",
    email: "",
    area: "Motijheel",
    creditLimit: 120000,
    paymentDays: 15,
    due: 118000,
    balance: 0,
  },
  {
    id: "c-007",
    name: "Green Leaf Mart",
    contactPerson: "Mehedi Hasan",
    phone: "01811000007",
    email: "greenleaf@shop.example",
    area: "Bashundhara",
    creditLimit: 60000,
    paymentDays: 15,
    due: 0,
    balance: 0,
  },
  {
    id: "c-008",
    name: "Star Pharmacy & Store",
    contactPerson: "Dr. Salma",
    phone: "01811000008",
    email: "",
    area: "Gulshan 2",
    creditLimit: 25000,
    paymentDays: 15,
    due: 31000,
    balance: 0,
  },
];

const reps = ["Karim (SR)", "Rumana (SR)", "Phone orders"];

// Demo only: a shop with a due has had it for a number of days that depends on its position.
export const demoShops: TShop[] = baseShops.map((shop, index) => ({
  ...shop,
  salesRep: reps[index % reps.length],
  oldestUnpaidDays: shop.due > 0 ? 5 + ((index * 7) % 30) : null,
}));

export function getDemoShop(id: string) {
  return demoShops.find((shop) => shop.id === id);
}
