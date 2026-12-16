export type TSupplier = {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  // A supplier who logs in answers purchase orders in the portal. Others are called by phone.
  usesPortal: boolean;
  openOrders: number;
  // What the supplier sells, shown under the name.
  supplies: string;
  // BDT for good pieces received, minus debit notes.
  owed: number;
  // BDT already paid to this supplier.
  paid: number;
  // BDT the company still has to pay this supplier (owed minus paid).
  payable: number;
};

export type TSupplierFormValues = Pick<
  TSupplier,
  "name" | "contactPerson" | "phone" | "email" | "address" | "usesPortal"
>;
