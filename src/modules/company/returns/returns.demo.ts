import type { TReturn, TReturnLine } from "./returns.types";

// DEMO DATA: no backend contract exists for returns yet. Replace with a module service and hook
// (see .ai/rules/api.md). Never use it in production.
export const demoReturnRate = "1.8%";

function line(
  id: string,
  productName: string,
  quantity: number,
  reason: TReturnLine["reason"],
  sellPrice: number,
  buyPrice: number,
  options: Partial<TReturnLine> = {},
): TReturnLine {
  return {
    id,
    productName,
    batch: "—",
    quantity,
    reason,
    decision: "",
    shelf: "A-3-14",
    sellPrice,
    buyPrice,
    goodWhenReceived: true,
    ...options,
  };
}

export const demoReturns: TReturn[] = [
  {
    id: "r-036",
    number: "RET-036",
    shopName: "Happy Corner",
    orderNumber: "SO-5485",
    date: "2026-12-16",
    shopMoney: "off_due",
    lines: [
      line("l-1", "Orange squash 1 L", 4, "Damaged", 160, 118, {
        batch: "OS-2410",
        shelf: "A-4-03",
        goodWhenReceived: false,
      }),
    ],
  },
  {
    id: "r-035",
    number: "RET-035",
    shopName: "Karim Store",
    orderNumber: "SO-5496",
    date: "2026-12-16",
    shopMoney: "off_due",
    lines: [
      line("l-1", "Drinking water 1 L", 12, "Damaged", 20, 14, {
        batch: "DW-2410",
        shelf: "A-2-04",
        goodWhenReceived: false,
      }),
      line("l-2", "Drinking water 1 L", 6, "Not wanted", 20, 14, {
        batch: "DW-2410",
        shelf: "A-2-04",
      }),
    ],
  },
  {
    id: "r-034",
    number: "RET-034",
    shopName: "Noor Variety Store",
    orderNumber: "SO-5510",
    date: "2026-12-14",
    shopMoney: "off_due",
    lines: [
      line("l-1", "Cream biscuits 100 g", 6, "Damaged", 16, 11, {
        batch: "CB-2410",
        shelf: "A-5-01",
        goodWhenReceived: false,
      }),
      line("l-2", "Cream biscuits 100 g", 4, "Not wanted", 16, 11, {
        batch: "CB-2410",
        shelf: "A-5-01",
      }),
    ],
  },
  {
    id: "r-033",
    number: "RET-033",
    shopName: "City Mart",
    orderNumber: "SO-5470",
    date: "2026-12-05",
    shopMoney: "balance",
    lines: [
      line("l-1", "Basmati rice 5 kg", 4, "Not wanted", 780, 610, {
        batch: "RC-2410",
        shelf: "B-2-31",
        decision: "put_back",
      }),
    ],
  },
  {
    id: "r-032",
    number: "RET-032",
    shopName: "Rahman Grocery",
    orderNumber: "SO-5490",
    date: "2026-11-29",
    shopMoney: "off_due",
    lines: [
      line("l-1", "Tea leaves 500 g", 10, "Expired", 240, 180, {
        decision: "dispose",
        batch: "TL-2308",
      }),
    ],
  },
];
