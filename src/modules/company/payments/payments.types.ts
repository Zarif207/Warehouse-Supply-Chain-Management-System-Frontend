export type TPaymentMethod = "cash" | "bkash" | "nagad" | "bank";

// "oldest": pay the oldest unpaid order first. "one": the user picks one order.
export type TAllocationMode = "oldest" | "one";

export const paymentMethods: { value: TPaymentMethod; label: string }[] = [
  { value: "cash", label: "Cash" },
  { value: "bkash", label: "bKash" },
  { value: "nagad", label: "Nagad" },
  { value: "bank", label: "Bank transfer" },
];

// Money collected by staff or an SR that a manager has not confirmed as handed in yet.
export type TCollector = {
  id: string;
  name: string;
  detail: string;
  amount: number;
};
