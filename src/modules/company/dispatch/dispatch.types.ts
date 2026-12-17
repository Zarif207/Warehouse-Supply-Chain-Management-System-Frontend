export type TDeliveryStatus =
  "ready" | "out" | "delivered" | "partly_delivered" | "failed" | "quarantine";

export type TDelivery = {
  id: string;
  orderNumber: string;
  shopName: string;
  address: string;
  shopEmail: string;
  units: number;
  total: number;
  status: TDeliveryStatus;
  assignedTo: string;
  trackingCode: string;
  // The 6-digit code the shop gives to the staff member. Empty until the goods leave.
  deliveryCode: string;
  wrongCodes: number;
  returnedUnits: number;
  paid: number;
  note: string;
};

export type TCompleteValues = {
  code: string;
  paid: number;
  returnedUnits: number;
  reason: string;
};
