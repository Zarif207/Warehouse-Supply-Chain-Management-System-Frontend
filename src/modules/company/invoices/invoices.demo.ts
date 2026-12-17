import { demoReturns } from "@/modules/company/returns/returns.demo";
import { demoSalesOrders } from "@/modules/company/sales-orders/sales-orders.demo";
import type { TInvoice, TInvoiceCompany, TInvoiceVersion } from "./invoices.types";

// DEMO DATA: no backend contract exists for invoices yet. Replace with a module service and hook
// (see .ai/rules/api.md). Never use it in production.
export const demoInvoiceCompany: TInvoiceCompany = {
  name: "Demo Company",
  address: "Plot 14, Tejgaon Industrial Area, Dhaka 1208",
  contact: "01711-100-200 · accounts@demo-company.example",
};

// Dates, discounts and what the shop paid or owed before are demo values by order number.
const invoiceDates: Record<string, string> = {
  "SO-5521": "2026-12-16",
  "SO-5519": "2026-12-16",
  "SO-5516": "2026-12-16",
  "SO-5514": "2026-12-16",
  "SO-5510": "2026-12-14",
};
const discounts: Record<string, number> = { "SO-5516": 500 };
const earlierDues: Record<string, number> = { "SO-5516": 57800, "SO-5521": 191600 };
const paidAtDelivery: Record<string, number> = { "SO-5514": 1740 };

// An invoice exists once the order is packed, so earlier orders have none.
const invoicedStatuses = ["packed", "out_for_delivery", "delivered"];

export const demoInvoices: TInvoice[] = demoSalesOrders
  .filter((order) => invoicedStatuses.includes(order.status))
  .map((order) => {
    const orderReturn = demoReturns.find((item) => item.orderNumber === order.number);
    const items = order.lines.map((line) => ({
      id: line.id,
      productName: line.productName,
      quantity: line.quantity,
      unitPrice: line.unitPrice,
      note: "",
    }));
    const base = {
      discount: discounts[order.number] ?? 0,
      discountBy: order.confirmedBy,
      earlierDue: earlierDues[order.number] ?? 0,
    };
    const packed: TInvoiceVersion = {
      ...base,
      version: 1,
      label: "Version 1 · when packed",
      items,
      paid: 0,
    };

    const versions = [packed];
    if (orderReturn) {
      // The shop pays only for the pieces it kept.
      const revisedItems = items.map((item) => {
        const returned = orderReturn.lines
          .filter((line) => line.productName === item.productName)
          .reduce((sum, line) => sum + line.quantity, 0);
        return returned === 0
          ? item
          : {
              ...item,
              quantity: item.quantity - returned,
              note: `${returned} pieces returned at delivery`,
            };
      });
      const total = revisedItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
      versions.unshift({
        ...base,
        version: 2,
        label: "Version 2 · revised",
        items: revisedItems,
        paid: order.isPaid ? total - base.discount : (paidAtDelivery[order.number] ?? 0),
      });
    } else if (order.isPaid || paidAtDelivery[order.number]) {
      const total = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
      packed.paid = order.isPaid ? total - base.discount : paidAtDelivery[order.number];
    }

    return {
      id: `inv-${order.number.slice(3)}`,
      number: `INV-${order.number.slice(3)}`,
      orderNumber: order.number,
      date: invoiceDates[order.number] ?? "2026-12-16",
      shopName: order.shopName,
      shopAddress: order.shopAddress,
      shopContact: order.shopContact,
      enteredBy: order.salesRep || order.enteredBy,
      confirmedBy: order.confirmedBy,
      deliveredBy: order.assignedTo,
      returnNumber: orderReturn?.number ?? "",
      versions,
    };
  });

export function getDemoInvoice(id: string) {
  return demoInvoices.find((invoice) => invoice.id === id) ?? null;
}
