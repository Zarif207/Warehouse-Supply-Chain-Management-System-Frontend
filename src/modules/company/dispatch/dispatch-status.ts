import type { TFailureReason, TPaymentMethod } from "./dispatch.types";

export const failureReasonChoices = [
  { value: "SHOP_CLOSED", label: "The shop is closed" },
  { value: "SHOP_REFUSED", label: "The shop does not want it" },
  { value: "WRONG_ADDRESS", label: "The address is wrong" },
  { value: "NO_PAYMENT", label: "The shop cannot pay" },
  { value: "OTHER", label: "Something else" },
] satisfies { value: TFailureReason; label: string }[];

export function failureLabel(reason: string | null) {
  return failureReasonChoices.find((item) => item.value === reason)?.label ?? "No reason given";
}

export const paymentMethodLabels: Record<TPaymentMethod, string> = {
  CASH: "Cash",
  BKASH: "bKash",
  NAGAD: "Nagad",
  BANK_TRANSFER: "Bank",
};
