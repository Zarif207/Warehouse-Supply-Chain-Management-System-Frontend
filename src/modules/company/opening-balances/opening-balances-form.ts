import { addMoney, compareMoney, multiplyMoney } from "@/lib/money";
import { isWholeNumberAtLeast } from "@/lib/validation";
import type {
  TDueDraft,
  TFormErrors,
  TGoodsDraft,
  TOpeningData,
  TOpeningDrafts,
  TOpeningDue,
  TOpeningGoods,
  TOpeningProduct,
  TOpeningRequest,
} from "./opening-balances.types";

// The server refuses more pieces than this on one line, and a batch code longer than the column.
const MAX_PIECES = 1_000_000;
const MAX_BATCH_LENGTH = 40;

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
  if (!warehouse?.shelves.some((shelf) => shelf.id === draft.shelfId)) {
    errors.shelfId = "Choose a shelf.";
  }
  if (!isWholeNumberAtLeast(draft.quantity, 1)) {
    errors.quantity = "Enter a whole number above 0.";
  } else if (product && getPieces(draft, product) > MAX_PIECES) {
    errors.quantity = "A line can hold at most 1,000,000 pieces.";
  }
  if (!isMoneyAtLeast(draft.buyingPrice, "0.01")) {
    errors.buyingPrice = "Enter the price you paid, with at most 2 decimals.";
  }

  const batch = toBatchCode(draft.batch);
  if (product?.tracksBatches) {
    if (!batch) errors.batch = "Enter the batch printed on the goods.";
    if (batch.length > MAX_BATCH_LENGTH) errors.batch = "A batch code has at most 40 characters.";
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
      item.shelfId === draft.shelfId &&
      item.batch === (product?.tracksBatches ? batch : ""),
  );
  if (isDuplicate) errors.shelfId = "These goods are already in the list for this shelf.";
  return errors;
}

export function toBatchCode(raw: string) {
  return raw.trim().toUpperCase();
}

export function checkDue(draft: TDueDraft): TFormErrors<TDueDraft> {
  const errors: TFormErrors<TDueDraft> = {};
  if (!draft.partyId) errors.partyId = "Choose a name.";
  if (!isMoneyAtLeast(draft.amount, "1")) {
    errors.amount = "Enter an amount of at least BDT 1, with at most 2 decimals.";
  }
  return errors;
}

// A typed amount as the server wants it: "50" and "50.5" become "50.00" and "50.50".
export function toMoney(raw: string) {
  return addMoney(raw.trim());
}

// Expired goods are entered too, because they are in the building. They stay on the shelf the user
// chose, but the server never sells an expired batch.
export function isExpired(item: TOpeningGoods, today: string) {
  return item.expiresOn !== "" && item.expiresOn < today;
}

// Stock value leaves expired goods out, because they cannot be sold.
export function getGoodsValue(goods: TOpeningGoods[], today: string) {
  return addMoney(
    ...goods
      .filter((item) => !isExpired(item, today))
      .map((item) => multiplyMoney(item.buyingPrice, item.quantity)),
  );
}

export function getDueTotal(dues: TOpeningDue[]) {
  return addMoney(...dues.map((item) => item.amount));
}

export function countDrafts(entries: { state: string }[]) {
  return entries.filter((item) => item.state === "draft").length;
}

// The one request body: only the entries that are not saved yet. An empty batch means the product
// does not use batches, so no batch is sent.
export function toOpeningRequest(drafts: TOpeningDrafts): TOpeningRequest {
  return {
    goods: drafts.goods.map((item) => ({
      productId: item.productId,
      shelfId: item.shelfId,
      ...(item.batch ? { batchNumber: item.batch, expiryDate: item.expiresOn } : {}),
      quantity: item.quantity,
      unitBuyingPrice: item.buyingPrice,
    })),
    shopDues: drafts.shopDues.map((due) => ({ shopId: due.partyId, amount: due.amount })),
    supplierDues: drafts.supplierDues.map((due) => ({
      supplierId: due.partyId,
      amount: due.amount,
    })),
  };
}

// Up to 10 digits and 2 decimals, which is what the server accepts.
function isMoneyAtLeast(raw: string, min: string) {
  const value = raw.trim();
  return /^\d{1,10}(\.\d{1,2})?$/.test(value) && compareMoney(value, min) >= 0;
}
