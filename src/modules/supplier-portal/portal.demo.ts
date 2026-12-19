import { demoPurchaseOrders } from "@/modules/company/purchase-orders/purchase-orders.demo";
import { portalSession } from "./portal-session";
import type { TPortalDebitNote, TPortalOrder } from "./portal.types";

// DEMO DATA: no backend contract exists for the supplier portal yet. Replace with a module service
// and hook (see .ai/rules/api.md). Never use it in production.
const firstCompany = "City Traders";
const secondCompany = "Metro Wholesale";

const ownOrders: TPortalOrder[] = demoPurchaseOrders
  .filter((order) => order.supplierName === portalSession.supplierName)
  .map((order) => ({ ...order, companyName: firstCompany }));

// Orders from a second company, so the portal shows each company's orders separately.
const metroOrders: TPortalOrder[] = [
  {
    id: "po-2207",
    number: "PO-2207",
    companyName: secondCompany,
    supplierName: portalSession.supplierName,
    supplierEmail: "",
    supplierPhone: "01711000007",
    warehouseName: "Mirpur Warehouse",
    status: "approved",
    createdBy: "Sohel M.",
    createdOn: "2026-12-18",
    expectedOn: "2026-12-26",
    lateDays: 0,
    approvedBy: "Farhana K.",
    paid: 0,
    lines: [
      line("l-1", "Basmati rice 5 kg", "RICE-5KG", 300, 0, 0, 0, 760),
      line("l-2", "Sugar 1 kg", "SUGAR-1KG", 500, 0, 0, 0, 118),
    ],
    deliveries: [],
    activity: [{ id: "a-1", actor: "Farhana K.", text: "Approved the order", at: "18 Dec, 17:10" }],
  },
  {
    id: "po-2203",
    number: "PO-2203",
    companyName: secondCompany,
    supplierName: portalSession.supplierName,
    supplierEmail: "",
    supplierPhone: "01711000007",
    warehouseName: "Mirpur Warehouse",
    status: "partly_received",
    createdBy: "Sohel M.",
    createdOn: "2026-12-04",
    expectedOn: "2026-12-14",
    lateDays: 5,
    approvedBy: "Farhana K.",
    paid: 20000,
    lines: [line("l-1", "Atta 2 kg", "ATTA-2KG", 400, 250, 240, 10, 295)],
    deliveries: [
      {
        id: "d-1",
        receiptNumber: "GRN-231",
        receivedAt: "12 Dec",
        checkedBy: "Rubel H.",
        arrived: 250,
        good: 240,
        damaged: 10,
      },
    ],
    activity: [
      {
        id: "a-1",
        actor: portalSession.supplierName,
        text: "Accepted in the portal, delivery 14 Dec",
        at: "5 Dec, 10:05",
      },
    ],
  },
];

function line(
  id: string,
  productName: string,
  sku: string,
  ordered: number,
  received: number,
  good: number,
  damaged: number,
  unitCost: number,
) {
  return { id, productName, sku, ordered, received, good, damaged, unitCost };
}

// A draft or an order that still waits for the owner is not sent to the supplier yet.
const hiddenStatuses = ["draft", "waiting_for_approval"];

export const demoPortalOrders: TPortalOrder[] = [...metroOrders, ...ownOrders].filter(
  (order) => !hiddenStatuses.includes(order.status),
);

export const demoPortalCompanies = [firstCompany, secondCompany];

export const demoPortalDebitNotes: TPortalDebitNote[] = [
  {
    id: "n-1",
    companyName: firstCompany,
    number: "DN-014",
    text: "5 bags of Atta 2kg from GRN-212 found damaged after receiving",
    amount: 4250,
  },
  {
    id: "n-2",
    companyName: secondCompany,
    number: "DN-003",
    text: "10 bags of Atta 2kg from GRN-231 were damaged at receiving",
    amount: 2950,
  },
];

export function getDemoPortalOrder(id: string) {
  return demoPortalOrders.find((order) => order.id === id) ?? null;
}
