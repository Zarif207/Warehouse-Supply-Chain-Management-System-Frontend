import { isNumberAtLeast, isWholeNumberAtLeast } from "@/lib/validation";
import type {
  TDueDraft,
  TFormErrors,
  TGoodsDraft,
  TOpeningData,
  TOpeningDue,
  TOpeningGoods,
  TOpeningProduct,
  TOpeningTab,
} from "./opening-balances.types";

export const openingTabs: { value: TOpeningTab; label: string }[] = [
  { value: "goods", label: "Goods" },
  { value: "shops", label: "Shops owe us" },
  { value: "suppliers", label: "We owe suppliers" },
];

export function toOpeningTab(raw: string | null): TOpeningTab {
  return openingTabs.find((tab) => tab.value === raw)?.value ?? "goods";
}

export function getPieces(draft: TGoodsDraft, product: TOpeningProduct) {
  return Number(draft.quantity) * (draft.unit === "cartons" ? product.piecesPerCarton : 1);
}

export function checkGoods(
  draft: TGoodsDraft,
  data: TOpeningData,
  saved: TOpeningGoods[],
): TFormErrors<TGoodsDraft> {
  const errors: TFormErrors<TGoodsDraft> = {};
  const product = data.products.find((item) => item.id === draft.productId);
  const warehouse = data.warehouses.find((item) => item.id === draft.warehouseId);
  if (!product) errors.productId = "Choose a product.";
  if (!warehouse) errors.warehouseId = "Choose a warehouse.";
  if (!draft.shelf) errors.shelf = "Choose a shelf.";
  if (!isWholeNumberAtLeast(draft.quantity, 1)) errors.quantity = "Enter a whole number above 0.";
  if (!isNumberAtLeast(draft.buyingPrice, 0.01)) errors.buyingPrice = "Enter the price you paid.";

  const batch = toBatchCode(draft.batch);
  if (product?.tracksBatches) {
    if (!batch) errors.batch = "Enter the batch printed on the goods.";
    if (!draft.expiresOn) errors.expiresOn = "Enter the expiry date.";
    // A batch is made once, so it has one expiry date in every warehouse.
    const sameBatch = saved.find((item) => item.productId === product.id && item.batch === batch);
    if (batch && sameBatch && draft.expiresOn && sameBatch.expiresOn !== draft.expiresOn) {
      errors.expiresOn = "This batch is already in the list with another expiry date.";
    }
  }

  const isDuplicate = saved.some(
    (item) =>
      item.productId === product?.id &&
      item.warehouseName === warehouse?.name &&
      item.shelf === draft.shelf &&
      item.batch === (product?.tracksBatches ? batch : ""),
  );
  if (isDuplicate) errors.shelf = "These goods are already in the list for this shelf.";
  return errors;
}

export function toBatchCode(raw: string) {
  return raw.trim().toUpperCase();
}

export function checkDue(draft: TDueDraft): TFormErrors<TDueDraft> {
  const errors: TFormErrors<TDueDraft> = {};
  if (!draft.partyId) errors.partyId = "Choose a name.";
  if (!isNumberAtLeast(draft.amount, 1)) errors.amount = "Enter an amount of at least BDT 1.";
  return errors;
}

// Expired goods are entered too, because they are in the building. They go to quarantine.
export function isExpired(item: TOpeningGoods, today: string) {
  return item.expiresOn !== "" && item.expiresOn < today;
}

// Stock value leaves quarantine out, so expired goods do not count.
export function getGoodsValue(goods: TOpeningGoods[], today: string) {
  return goods
    .filter((item) => !isExpired(item, today))
    .reduce((sum, item) => sum + item.quantity * item.buyingPrice, 0);
}

export function getDueTotal(dues: TOpeningDue[]) {
  return dues.reduce((sum, item) => sum + item.amount, 0);
}

export function countDrafts(entries: { state: string }[]) {
  return entries.filter((item) => item.state === "draft").length;
}
