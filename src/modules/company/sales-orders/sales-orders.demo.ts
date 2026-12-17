import type { TPickStatus, TSalesOrder, TSalesOrderLine } from "./sales-orders.types";

// DEMO DATA: no backend contract exists for sales orders yet. Replace with a module service and
// hook (see .ai/rules/api.md). Never use it in production.
export const demoSalesWarehouses = [
  "Dhaka Main Warehouse",
  "Chattogram Warehouse",
  "Sylhet Warehouse",
];

export const demoSalesShops = [
  "Karim Store",
  "Rahman Grocery",
  "City Mart",
  "Noor Variety Store",
  "Happy Corner",
  "Bismillah Traders",
  "Green Leaf Mart",
  "Star Pharmacy & Store",
];

// Selling prices follow the product demo data. Stock is what can still be sold today.
export const demoSalesProducts = [
  { name: "Mango juice 250 ml", sku: "8901234500011", unitPrice: 25, stock: 610 },
  { name: "Cream biscuits 100 g", sku: "8901234500028", unitPrice: 16, stock: 940 },
  { name: "Drinking water 1 L", sku: "8901234500059", unitPrice: 20, stock: 600 },
  { name: "Basmati rice 5 kg", sku: "8901234500073", unitPrice: 780, stock: 90 },
  { name: "Orange squash 1 L", sku: "8901234500097", unitPrice: 160, stock: 120 },
  { name: "Tea leaves 500 g", sku: "8901234500110", unitPrice: 240, stock: 80 },
  { name: "Hex bolts M8 x 40 mm", sku: "SF-1003", unitPrice: 130, stock: 38 },
  { name: "LED bulb 9 W", sku: "8901234500066", unitPrice: 110, stock: 300 },
];

export type TShopInfo = {
  address: string;
  contact: string;
  email: string;
  due: number;
  creditLimit: number;
};

export const demoShopInfo: Record<string, TShopInfo> = {
  "Karim Store": {
    address: "Mirpur 10, Dhaka",
    contact: "Karim · 01711-555-101",
    email: "karim@karimstore.example",
    due: 1260,
    creditLimit: 50000,
  },
  "Rahman Grocery": {
    address: "Dhanmondi 27, Dhaka",
    contact: "Rahman · 01711-555-102",
    email: "",
    due: 64500,
    creditLimit: 80000,
  },
  "City Mart": {
    address: "Road 11, Banani, Dhaka 1213",
    contact: "Store manager Selina · 01712-555-901",
    email: "orders@citymart.example",
    due: 12400,
    creditLimit: 60000,
  },
  "Noor Variety Store": {
    address: "Uttara Sector 7, Dhaka",
    contact: "Noor · 01711-555-104",
    email: "",
    due: 0,
    creditLimit: 30000,
  },
  "Happy Corner": {
    address: "Gulshan 2, Dhaka",
    contact: "Happy · 01711-555-105",
    email: "happy@corner.example",
    due: 12000,
    creditLimit: 40000,
  },
  "Bismillah Traders": {
    address: "Agrabad, Chattogram",
    contact: "Bismillah · 01711-555-106",
    email: "",
    due: 118000,
    creditLimit: 120000,
  },
  "Green Leaf Mart": {
    address: "Dhanmondi 8, Dhaka",
    contact: "Green · 01711-555-107",
    email: "green@leafmart.example",
    due: 0,
    creditLimit: 60000,
  },
  "Star Pharmacy & Store": {
    address: "Zindabazar, Sylhet",
    contact: "Star · 01711-555-108",
    email: "",
    due: 31000,
    creditLimit: 25000,
  },
};

function line(
  id: string,
  productName: string,
  quantity: number,
  available: number,
  reservedFrom = "",
  pickStatus: TPickStatus = "none",
): TSalesOrderLine {
  const product = demoSalesProducts.find((item) => item.name === productName);
  return {
    id,
    productName,
    sku: product?.sku ?? "",
    quantity,
    unitPrice: product?.unitPrice ?? 0,
    available,
    reservedFrom,
    pickStatus,
  };
}

type TBaseOrder = Omit<
  TSalesOrder,
  "shopAddress" | "shopContact" | "shopEmail" | "shopDue" | "creditLimit"
>;

const baseOrders: TBaseOrder[] = [
  {
    id: "so-5540",
    number: "SO-5540",
    shopName: "Bismillah Traders",
    warehouseName: "Chattogram Warehouse",
    status: "pending",
    salesRep: "Karim",
    enteredBy: "Karim",
    confirmedBy: "",
    enteredAt: "08:40",
    dueLabel: "Overdue",
    isOverdue: true,
    isPaid: false,
    assignedTo: "",
    lines: [
      line("l-1", "Basmati rice 5 kg", 40, 28),
      line("l-2", "Tea leaves 500 g", 20, 20),
      line("l-3", "Orange squash 1 L", 12, 12),
    ],
    activity: [{ id: "a-1", actor: "Karim", text: "Entered the order", at: "08:40" }],
  },
  {
    id: "so-5538",
    number: "SO-5538",
    shopName: "Star Pharmacy & Store",
    warehouseName: "Sylhet Warehouse",
    status: "pending",
    salesRep: "",
    enteredBy: "Nusrat A.",
    confirmedBy: "",
    enteredAt: "08:55",
    dueLabel: "Today",
    isOverdue: false,
    isPaid: false,
    assignedTo: "",
    lines: [
      line("l-1", "Drinking water 1 L", 300, 600),
      line("l-2", "Mango juice 250 ml", 400, 710),
    ],
    activity: [
      { id: "a-1", actor: "Nusrat A.", text: "Entered the order after a phone call", at: "08:55" },
    ],
  },
  {
    id: "so-5531",
    number: "SO-5531",
    shopName: "City Mart",
    warehouseName: "Dhaka Main Warehouse",
    status: "picking",
    salesRep: "Karim",
    enteredBy: "Karim",
    confirmedBy: "Nusrat A.",
    enteredAt: "09:05",
    dueLabel: "Today",
    isOverdue: false,
    isPaid: false,
    assignedTo: "Habib",
    lines: [
      line("l-1", "Mango juice 250 ml", 100, 610, "A-3-12 · MJ-2411 · exp 12 Jan", "picked"),
      line("l-2", "Basmati rice 5 kg", 60, 90, "B-2-31 · RC-2410", "picked"),
      line("l-3", "Tea leaves 500 g", 20, 80, "A-1-04 · GT-2410", "next"),
      line("l-4", "Cream biscuits 100 g", 20, 940, "B-1-18 · CB-2410", "waiting"),
    ],
    activity: [
      { id: "a-1", actor: "Mitu S.", text: "Picked Basmati rice 5 kg", at: "10:05" },
      { id: "a-2", actor: "Mitu S.", text: "Picked Mango juice 250 ml", at: "09:58" },
      {
        id: "a-3",
        actor: "Nusrat A.",
        text: "Confirmed the order, 200 units reserved",
        at: "09:20",
      },
      { id: "a-4", actor: "Karim", text: "Entered the order", at: "09:05" },
    ],
  },
  {
    id: "so-5530",
    number: "SO-5530",
    shopName: "Karim Store",
    warehouseName: "Dhaka Main Warehouse",
    status: "confirmed",
    salesRep: "Rina",
    enteredBy: "Rina",
    confirmedBy: "Nusrat A.",
    enteredAt: "09:10",
    dueLabel: "Today",
    isOverdue: false,
    isPaid: false,
    assignedTo: "",
    lines: [
      line("l-1", "Cream biscuits 100 g", 200, 940, "A-5-01 · CB-2411"),
      line("l-2", "Drinking water 1 L", 120, 600, "A-2-04 · DW-2410"),
    ],
    activity: [
      {
        id: "a-1",
        actor: "Nusrat A.",
        text: "Confirmed the order, 320 units reserved",
        at: "09:25",
      },
      { id: "a-2", actor: "Rina", text: "Entered the order", at: "09:10" },
    ],
  },
  {
    id: "so-5527",
    number: "SO-5527",
    shopName: "Noor Variety Store",
    warehouseName: "Dhaka Main Warehouse",
    status: "confirmed",
    salesRep: "",
    enteredBy: "Arif K.",
    confirmedBy: "Arif K.",
    enteredAt: "Yesterday 16:20",
    dueLabel: "Overdue",
    isOverdue: true,
    isPaid: false,
    assignedTo: "",
    lines: [
      line("l-1", "Orange squash 1 L", 60, 120, "A-4-03 · OS-2410"),
      line("l-2", "LED bulb 9 W", 40, 300, "H-2-01 · LB-2409"),
    ],
    activity: [
      {
        id: "a-1",
        actor: "Arif K.",
        text: "Confirmed the order, 100 units reserved",
        at: "Yesterday 16:30",
      },
      {
        id: "a-2",
        actor: "Arif K.",
        text: "Entered the order after a phone call",
        at: "Yesterday 16:20",
      },
    ],
  },
  {
    id: "so-5525",
    number: "SO-5525",
    shopName: "Rahman Grocery",
    warehouseName: "Dhaka Main Warehouse",
    status: "picking",
    salesRep: "Karim",
    enteredBy: "Karim",
    confirmedBy: "Nusrat A.",
    enteredAt: "08:30",
    dueLabel: "Today",
    isOverdue: false,
    isPaid: false,
    assignedTo: "Jamal",
    lines: [
      line("l-1", "Basmati rice 5 kg", 20, 90, "B-2-31 · RC-2410", "picked"),
      line("l-2", "Tea leaves 500 g", 16, 80, "A-1-04 · GT-2410", "next"),
    ],
    activity: [
      { id: "a-1", actor: "Shila P.", text: "Picked Basmati rice 5 kg", at: "10:20" },
      {
        id: "a-2",
        actor: "Nusrat A.",
        text: "Confirmed the order, 36 units reserved",
        at: "08:45",
      },
    ],
  },
  {
    id: "so-5523",
    number: "SO-5523",
    shopName: "Green Leaf Mart",
    warehouseName: "Dhaka Main Warehouse",
    status: "picking",
    salesRep: "",
    enteredBy: "Arif K.",
    confirmedBy: "Arif K.",
    enteredAt: "08:10",
    dueLabel: "Today",
    isOverdue: false,
    isPaid: true,
    assignedTo: "Habib",
    lines: [
      line("l-1", "Cream biscuits 100 g", 60, 940, "A-5-01 · CB-2411", "picked"),
      line("l-2", "Mango juice 250 ml", 32, 610, "A-3-12 · MJ-2411 · exp 12 Jan", "next"),
    ],
    activity: [
      { id: "a-1", actor: "Mitu S.", text: "Picked Cream biscuits 100 g", at: "10:40" },
      { id: "a-2", actor: "Arif K.", text: "Confirmed the order, 92 units reserved", at: "08:20" },
    ],
  },
  {
    id: "so-5521",
    number: "SO-5521",
    shopName: "City Mart",
    warehouseName: "Dhaka Main Warehouse",
    status: "packed",
    salesRep: "Karim",
    enteredBy: "Karim",
    confirmedBy: "Nusrat A.",
    enteredAt: "Yesterday 14:00",
    dueLabel: "Today",
    isOverdue: false,
    isPaid: false,
    assignedTo: "",
    lines: [line("l-1", "Basmati rice 5 kg", 30, 90, "B-2-31 · RC-2410", "picked")],
    activity: [
      { id: "a-1", actor: "Shila P.", text: "Packed the order", at: "09:15" },
      {
        id: "a-2",
        actor: "Nusrat A.",
        text: "Confirmed the order, 30 units reserved",
        at: "Yesterday 14:20",
      },
    ],
  },
  {
    id: "so-5519",
    number: "SO-5519",
    shopName: "Happy Corner",
    warehouseName: "Dhaka Main Warehouse",
    status: "packed",
    salesRep: "",
    enteredBy: "Nusrat A.",
    confirmedBy: "Nusrat A.",
    enteredAt: "Yesterday 12:10",
    dueLabel: "Today",
    isOverdue: false,
    isPaid: true,
    assignedTo: "Jamal",
    lines: [line("l-1", "Orange squash 1 L", 24, 120, "A-4-03 · OS-2410", "picked")],
    activity: [
      { id: "a-1", actor: "Mitu S.", text: "Packed the order", at: "08:50" },
      {
        id: "a-2",
        actor: "Nusrat A.",
        text: "Confirmed the order, 24 units reserved",
        at: "Yesterday 12:20",
      },
    ],
  },
  {
    id: "so-5516",
    number: "SO-5516",
    shopName: "Rahman Grocery",
    warehouseName: "Dhaka Main Warehouse",
    status: "out_for_delivery",
    salesRep: "Karim",
    enteredBy: "Karim",
    confirmedBy: "Arif K.",
    enteredAt: "Yesterday 11:00",
    dueLabel: "On the way",
    isOverdue: false,
    isPaid: false,
    assignedTo: "Habib",
    lines: [
      line("l-1", "Mango juice 250 ml", 80, 610, "A-3-12 · MJ-2411", "picked"),
      line("l-2", "Hex bolts M8 x 40 mm", 40, 38, "H-1-01", "picked"),
    ],
    activity: [
      {
        id: "a-1",
        actor: "Habib",
        text: "Left the warehouse, tracking link sent to the shop",
        at: "09:40",
      },
    ],
  },
  {
    id: "so-5514",
    number: "SO-5514",
    shopName: "Karim Store",
    warehouseName: "Dhaka Main Warehouse",
    status: "out_for_delivery",
    salesRep: "Rina",
    enteredBy: "Rina",
    confirmedBy: "Arif K.",
    enteredAt: "Yesterday 10:00",
    dueLabel: "Code entered",
    isOverdue: false,
    isPaid: false,
    assignedTo: "Jamal",
    lines: [line("l-1", "Drinking water 1 L", 150, 600, "A-2-04 · DW-2410", "picked")],
    activity: [
      {
        id: "a-1",
        actor: "Jamal",
        text: "Entered the 6-digit delivery code at the shop",
        at: "10:55",
      },
    ],
  },
  {
    id: "so-5510",
    number: "SO-5510",
    shopName: "Noor Variety Store",
    warehouseName: "Dhaka Main Warehouse",
    status: "delivered",
    salesRep: "",
    enteredBy: "Nusrat A.",
    confirmedBy: "Nusrat A.",
    enteredAt: "Two days ago 15:00",
    dueLabel: "Delivered",
    isOverdue: false,
    isPaid: true,
    assignedTo: "Habib",
    lines: [line("l-1", "Cream biscuits 100 g", 100, 940, "A-5-01 · CB-2410", "picked")],
    activity: [
      { id: "a-1", actor: "Habib", text: "Delivered, shop paid in cash", at: "Yesterday 11:30" },
    ],
  },
  {
    id: "so-5508",
    number: "SO-5508",
    shopName: "Happy Corner",
    warehouseName: "Dhaka Main Warehouse",
    status: "cancelled",
    salesRep: "Rina",
    enteredBy: "Rina",
    confirmedBy: "",
    enteredAt: "Two days ago 11:00",
    dueLabel: "Cancelled",
    isOverdue: false,
    isPaid: false,
    assignedTo: "",
    lines: [line("l-1", "LED bulb 9 W", 50, 300)],
    activity: [
      {
        id: "a-1",
        actor: "Nusrat A.",
        text: "Cancelled the order: the shop changed its mind",
        at: "Two days ago 13:00",
      },
    ],
  },
];

export const demoSalesOrders: TSalesOrder[] = baseOrders.map((order) => {
  const shop = demoShopInfo[order.shopName];
  return {
    ...order,
    shopAddress: shop?.address ?? "",
    shopContact: shop?.contact ?? "",
    shopEmail: shop?.email ?? "",
    shopDue: shop?.due ?? 0,
    creditLimit: shop?.creditLimit ?? 0,
  };
});

export const demoSalesReps = ["Karim", "Rina"];

export function getDemoSalesOrder(id: string) {
  return demoSalesOrders.find((order) => order.id === id) ?? null;
}
export const demoSalesStaff = ["Habib", "Jamal", "Mitu S.", "Shila P."];
