import { Banknote, Ellipsis, Lock, MapPin, X } from "lucide-react";
import type { TFailureReason, TPaymentMethod } from "./dispatch.types";

export const failureReasonChoices = [
  { value: "SHOP_CLOSED", label: "The shop is closed", icon: Lock },
  { value: "SHOP_REFUSED", label: "The shop does not want it", icon: X },
  { value: "WRONG_ADDRESS", label: "The address is wrong", icon: MapPin },
  { value: "NO_PAYMENT", label: "The shop cannot pay", icon: Banknote },
  { value: "OTHER", label: "Something else", icon: Ellipsis },
] satisfies { value: TFailureReason; label: string; icon: typeof Lock }[];

export function failureLabel(reason: string | null) {
  return failureReasonChoices.find((item) => item.value === reason)?.label ?? "No reason given";
}

export const paymentMethodLabels: Record<TPaymentMethod, string> = {
  CASH: "Cash",
  BKASH: "bKash",
  NAGAD: "Nagad",
  BANK_TRANSFER: "Bank",
};
