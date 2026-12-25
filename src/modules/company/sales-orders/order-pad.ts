import { addMoney, compareMoney, multiplyMoney, subtractMoney } from "@/lib/money";
import type { TProductLookup } from "./sales-orders.types";

// The order while it is being typed: one line per product.
export type TPadLine = {
  productId: string;
  // What stands on the keypad, in pieces or in cartons.
  typed: string;
  isCartons: boolean;
  // Null keeps the product's selling price. Only the owner and managers change it.
  price: string | null;
};

export type TPadRow = TPadLine & {
  product: TProductLookup;
  pieces: number;
  unitPrice: string;
  total: string;
  priceError: string;
};

export type TDiscount = { type: "AMOUNT" | "PERCENT"; value: string };

export const MAX_PIECES = 1_000_000;
// The form the API accepts for money.
const AMOUNT_PATTERN = /^\d{1,10}(\.\d{1,2})?$/;

export function newLine(productId: string): TPadLine {
  return { productId, typed: "", isCartons: false, price: null };
}

export function readLine(line: TPadLine, product: TProductLookup): TPadRow {
  const pieces = Number(line.typed || 0) * (line.isCartons ? product.cartonSize : 1);
  const wanted = line.price ?? product.sellingPrice;
  const isPrice = AMOUNT_PATTERN.test(wanted);
  const unitPrice = isPrice ? wanted : product.sellingPrice;
  return {
    ...line,
    product,
    pieces,
    unitPrice,
    total: multiplyMoney(unitPrice, pieces),
    priceError: isPrice ? "" : "Write a price such as 70 or 70.50.",
  };
}

// Whole paisa of an amount or of a percent, so no float is involved.
function hundredths(value: string) {
  return BigInt(addMoney(value).replace(".", ""));
}

export function discountOf(subtotal: string, discount: TDiscount) {
  const none = { amount: "0.00", total: subtotal, error: "" };
  const { type, value } = discount;
  if (!value) return none;
  if (!AMOUNT_PATTERN.test(value)) return { ...none, error: "Write a number such as 50." };
  if (type === "PERCENT" && compareMoney(value, "100") > 0) {
    return { ...none, error: "A discount cannot be more than 100 percent." };
  }
  let amount = addMoney(value);
  if (type === "PERCENT") {
    const paisa = (hundredths(subtotal) * hundredths(value) + BigInt(5000)) / BigInt(10000);
    const text = paisa.toString().padStart(3, "0");
    amount = `${text.slice(0, -2)}.${text.slice(-2)}`;
  }
  if (compareMoney(amount, subtotal) > 0) {
    return { ...none, error: "The discount is more than the order." };
  }
  return { amount, total: subtractMoney(subtotal, amount), error: "" };
}
