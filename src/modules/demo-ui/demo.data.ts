// Sample rows copied from the design drafts. Nothing here reaches the backend.
export const companies = [
  { name: "City Traders", detail: "Manager, Dhaka", lastUsed: true, paused: false },
  { name: "Meghna Distributors", detail: "Staff, Narayanganj", lastUsed: false, paused: false },
  {
    name: "Surma Trading",
    detail: "Paused by StockFlow. Ask the owner.",
    lastUsed: false,
    paused: true,
  },
];

export const warehouses = [
  { name: "Dhaka (DHK)", detail: "Plot 12, Tejgaon Industrial Area" },
  { name: "Chattogram (CTG)", detail: "Block B, Sagorika Road" },
];

export const members = [
  {
    name: "Shakil",
    email: "shakil@example.com",
    role: "Owner",
    warehouse: "All warehouses",
    approval: "Any amount",
    status: "Active",
    lastActive: "10 min ago",
  },
  {
    name: "Sadia",
    email: "sadia@example.com",
    role: "Manager",
    warehouse: "Dhaka",
    approval: "Up to BDT 3,000",
    status: "Active",
    lastActive: "Now",
  },
  {
    name: "Imran",
    email: "imran@example.com",
    role: "Manager",
    warehouse: "Chattogram",
    approval: "Up to BDT 50,000",
    status: "Active",
    lastActive: "1 hour ago",
  },
  {
    name: "Jamal",
    email: "jamal@example.com",
    role: "Staff",
    warehouse: "Dhaka",
    approval: "None",
    status: "Active",
    lastActive: "Now",
  },
  {
    name: "Rafi",
    email: "rafi@example.com",
    role: "Staff",
    warehouse: "Dhaka",
    approval: "None",
    status: "Active",
    lastActive: "20 min ago",
  },
  {
    name: "Nasima",
    email: "nasima@example.com",
    role: "Staff",
    warehouse: "Dhaka",
    approval: "None",
    status: "Active",
    lastActive: "Yesterday",
  },
  {
    name: "Babul",
    email: "babul@example.com",
    role: "Staff",
    warehouse: "Chattogram",
    approval: "None",
    status: "Active",
    lastActive: "3 hours ago",
  },
  {
    name: "Mitu",
    email: "mitu@example.com",
    role: "Staff",
    warehouse: "Dhaka",
    approval: "None",
    status: "Invited",
    lastActive: "Link works until 1 Jan",
  },
  {
    name: "Kajol",
    email: "kajol@example.com",
    role: "Staff",
    warehouse: "Chattogram",
    approval: "None",
    status: "Expired",
    lastActive: "Link ended 14 Dec",
  },
];
export type TMember = (typeof members)[number];

export const abilities = [
  {
    area: "In the warehouse",
    items: [
      "Receive and check deliveries",
      "Put goods on shelves",
      "Pick, pack and deliver",
      "Count stock",
    ],
  },
  { area: "With shops", items: ["Enter orders", "Record money"] },
];

export const stock = [
  {
    product: "Mango juice",
    sku: "MJ-250",
    shelf: "A-01-03",
    pieces: "90",
    cost: "50",
    batch: "MJ-2412",
    value: "4,500",
  },
  {
    product: "Orange juice",
    sku: "OJ-250",
    shelf: "A-01-01",
    pieces: "240",
    cost: "48",
    batch: "OJ250-OP1",
    value: "11,520",
  },
  {
    product: "Lychee drink",
    sku: "LD-200",
    shelf: "A-01-02",
    pieces: "300",
    cost: "22",
    batch: "LD200-OP1",
    value: "6,600",
  },
];

export const products = [
  { name: "Miniket rice 5 kg", sku: "MR-5K", price: "BDT 335" },
  { name: "Toast biscuit 300 g", sku: "TB-300", price: "BDT 58" },
  { name: "Black tea 400 g", sku: "BT-400", price: "BDT 178" },
  { name: "Beauty soap 100 g", sku: "BS-100", price: "BDT 42" },
  { name: "Drinking water 500 ml", sku: "DW-500", price: "BDT 11" },
  { name: "Coconut water 330 ml", sku: "CW-330", price: "BDT 62" },
];
export type TProduct = (typeof products)[number];
