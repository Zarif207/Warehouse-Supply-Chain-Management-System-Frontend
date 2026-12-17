import type { TBoxType, TPackOrder, TPickItem } from "./picking.types";

export const demoPickWarehouse = "Dhaka Central";

export const demoBoxTypes: TBoxType[] = ["Small carton", "Large carton", "Pallet"];

export const demoPickItems: TPickItem[] = [
  {
    id: "p1",
    shelf: "A-3-12",
    productName: "Mango juice 1L",
    sku: "MNG-1L",
    batch: "MJ-2409",
    quantity: 10,
    orders: [{ orderNumber: "SO-5531", shopName: "City Mart", quantity: 10 }],
    status: "picked",
  },
  {
    id: "p2",
    shelf: "A-3-13",
    productName: "Mango juice 1L",
    sku: "MNG-1L",
    batch: "MJ-2410",
    quantity: 12,
    orders: [{ orderNumber: "SO-5525", shopName: "Rahman Grocery", quantity: 12 }],
    status: "picked",
  },
  {
    id: "p3",
    shelf: "B-2-31",
    productName: "Rice 5kg",
    sku: "RIC-5K",
    batch: "RC-2407",
    quantity: 60,
    orders: [{ orderNumber: "SO-5531", shopName: "City Mart", quantity: 60 }],
    status: "picked",
  },
  {
    id: "p4",
    shelf: "A-1-04",
    productName: "Green tea 100 bags",
    sku: "TEA-100",
    batch: "GT-2410",
    quantity: 26,
    orders: [
      { orderNumber: "SO-5531", shopName: "City Mart", quantity: 20 },
      { orderNumber: "SO-5525", shopName: "Corner Grocery", quantity: 6 },
    ],
    status: "todo",
  },
  {
    id: "p5",
    shelf: "A-2-09",
    productName: "Milk powder 500g",
    sku: "MLK-500",
    batch: "MP-2408",
    quantity: 6,
    orders: [{ orderNumber: "SO-5525", shopName: "Corner Grocery", quantity: 6 }],
    status: "todo",
  },
  {
    id: "p6",
    shelf: "B-1-19",
    productName: "Sugar 1kg",
    sku: "SUG-1K",
    batch: "SG-2412",
    quantity: 2,
    orders: [{ orderNumber: "SO-5525", shopName: "Corner Grocery", quantity: 2 }],
    status: "todo",
    notice:
      "Shelf changed. 2 Sugar 1kg were reported missing on B-1-18, so the manager reserved them from B-1-19, the next batch by expiry.",
  },
  {
    id: "p7",
    shelf: "C-1-02",
    productName: "Soybean oil 5L",
    sku: "OIL-5L",
    batch: "SO-2411",
    quantity: 24,
    orders: [{ orderNumber: "SO-5531", shopName: "City Mart", quantity: 24 }],
    status: "todo",
  },
];

export const demoPackOrders: TPackOrder[] = [
  {
    id: "so-5521",
    number: "SO-5521",
    shopName: "City Mart, Gulshan",
    area: "Gulshan",
    assignedTo: "Habib",
    lines: [
      { id: "l1", productName: "Soybean oil 5L", sku: "OIL-5L", quantity: 24, scanned: 24 },
      { id: "l2", productName: "Sugar 1kg", sku: "SUG-1K", quantity: 24, scanned: 18 },
    ],
  },
  {
    id: "so-5519",
    number: "SO-5519",
    shopName: "Noor Variety Store, Mirpur",
    area: "Mirpur",
    assignedTo: "",
    lines: [
      { id: "l1", productName: "Rice 5kg", sku: "RIC-5K", quantity: 30, scanned: 0 },
      { id: "l2", productName: "Lentils 1kg", sku: "LEN-1K", quantity: 20, scanned: 0 },
    ],
  },
];
