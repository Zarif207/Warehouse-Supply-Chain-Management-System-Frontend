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
  // BDT the company still has to pay this supplier.
  payable: number;
};

export type TSupplierFormValues = Pick<
  TSupplier,
  "name" | "contactPerson" | "phone" | "email" | "address" | "usesPortal"
>;
