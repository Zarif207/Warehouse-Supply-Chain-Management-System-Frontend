export type TInvoiceItem = {
  id: string;
  productName: string;
  quantity: number;
  // BDT per piece. Prices already include VAT.
  unitPrice: number;
  // For example "10 pieces returned at delivery", shown under the product on a revised invoice.
  note: string;
};

// Version 1 is made when the order is packed. A return at delivery makes version 2 with the
// same invoice number, and version 1 is kept.
export type TInvoiceVersion = {
  version: 1 | 2;
  label: string;
  items: TInvoiceItem[];
  discount: number;
  discountBy: string;
  paid: number;
  earlierDue: number;
};

export type TInvoice = {
  id: string;
  number: string;
  orderNumber: string;
  // ISO date.
  date: string;
  shopName: string;
  shopAddress: string;
  shopContact: string;
  enteredBy: string;
  confirmedBy: string;
  deliveredBy: string;
  // The return that made version 2, or "" when there is none.
  returnNumber: string;
  // Newest version first.
  versions: TInvoiceVersion[];
};

export type TInvoiceCompany = {
  name: string;
  address: string;
  contact: string;
};
