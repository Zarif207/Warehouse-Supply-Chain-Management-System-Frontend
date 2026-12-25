import { addMoney, multiplyMoney } from "@/lib/money";
import { isWholeNumberAtLeast } from "@/lib/validation";
import type { TPurchaseOrderDetail } from "./purchase-orders.types";

// What the page knows about a product that can be ordered.
export type TShelfProduct = {
  id: string;
  name: string;
  sku: string;
  cartonSize: number;
  // Free pieces in the chosen warehouse. Unknown until the answer is there.
  available?: number;
  buyingPrice?: string;
};

export type TBasketLine = {
  productId: string;
  // As typed. Null until the user types: one carton.
  quantity: string | null;
  isCartons: boolean;
  // As typed. Null until the user types: the supplier's price.
  price: string | null;
  // A product found by searching, which the other answers may not hold.
  picked?: TShelfProduct;
};

export type TBasket = {
  supplierId: string;
  warehouseId: string;
  // Null until the user picks a day: today plus the delivery days of the supplier.
  wanted: string | null;
  notes: string;
  lines: TBasketLine[];
};

export const emptyBasket: TBasket = {
  supplierId: "",
  warehouseId: "",
  wanted: null,
  notes: "",
  lines: [],
};

export function newLine(productId: string, picked?: TShelfProduct): TBasketLine {
  return { productId, quantity: null, isCartons: false, price: null, picked };
}

// A saved order as a basket: to change a draft, or to copy an old order into a new one.
export function basketOf(order: TPurchaseOrderDetail, isCopy: boolean): TBasket {
  return {
    supplierId: order.supplier.id,
    warehouseId: order.warehouse.id,
    wanted: isCopy ? null : (order.requestedDeliveryDate ?? ""),
    notes: order.notes ?? "",
    lines: order.items.map((item) => ({
      productId: item.product.id,
      quantity: String(item.quantityOrdered),
      isCartons: false,
      price: item.unitBuyingPrice,
    })),
  };
}

const PRICE = /^\d{1,10}(\.\d{1,2})?$/;

// A line with everything filled in, ready to show and to send.
export function readLine(line: TBasketLine, known: TShelfProduct | undefined) {
  const product = known ?? line.picked;
  const cartonSize = product?.cartonSize ?? 1;
  const isCartons = line.isCartons && cartonSize > 1;
  const quantity = line.quantity ?? String(isCartons ? 1 : cartonSize);
  // The stock answer holds no price, so a searched product keeps the one it was picked with.
  const price = line.price ?? known?.buyingPrice ?? line.picked?.buyingPrice ?? "";
  const isQuantity = isWholeNumberAtLeast(quantity, 1);
  const isPrice = PRICE.test(price.trim());
  const pieces = isQuantity ? Number(quantity) * (isCartons ? cartonSize : 1) : 0;
  return {
    productId: line.productId,
    name: product?.name ?? "",
    sku: product?.sku ?? "",
    cartonSize,
    isCartons,
    quantity,
    price,
    pieces,
    total: isQuantity && isPrice ? multiplyMoney(price.trim(), pieces) : "0.00",
    quantityError: isQuantity ? "" : "Type a whole number",
    priceError: isPrice ? "" : "Type a price",
  };
}

export type TReadLine = ReturnType<typeof readLine>;

export function totalOf(lines: TReadLine[]) {
  return addMoney("0.00", ...lines.map((line) => line.total));
}
