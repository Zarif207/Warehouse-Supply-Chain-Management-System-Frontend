import { getDemoShopLedger } from "./shop-ledger.demo";
import type { TShop, TShopBill, TShopLedger } from "./shops.types";

export function getBillDue(bill: TShopBill) {
  return bill.bill - bill.paid;
}

// A shop without recorded bills but with a due starts from an opening due (PRD: opening dues).
export function getShopLedger(shop: TShop): TShopLedger {
  const ledger = getDemoShopLedger(shop.id);
  if (ledger) return ledger;
  if (shop.due === 0) return { bills: [], entries: [] };
  return {
    bills: [
      { id: "opening", orderNumber: "Opening due", date: "2026-12-01", bill: shop.due, paid: 0 },
    ],
    entries: [],
  };
}
