import { isEmail, isPhone, isWholeNumberAtLeast } from "@/lib/validation";
import { maxExpiringSoonDays, type TCompanyDetails } from "./settings.types";

export type TCompanyDetailsErrors = Partial<Record<keyof TCompanyDetails, string>>;

export function trimDetails(draft: TCompanyDetails): TCompanyDetails {
  return {
    name: draft.name.trim(),
    address: draft.address.trim(),
    city: draft.city.trim(),
    phone: draft.phone.trim(),
    email: draft.email.trim(),
  };
}

// Only the name is required. The other fields are printed on invoices when they are filled in.
export function validateDetails(draft: TCompanyDetails): TCompanyDetailsErrors {
  const details = trimDetails(draft);
  const errors: TCompanyDetailsErrors = {};
  if (!details.name) errors.name = "Enter the company name.";
  else if (details.name.length > 120) errors.name = "Use 120 characters or fewer.";
  if (details.city.length > 80) errors.city = "Use 80 characters or fewer.";
  if (details.phone && !isPhone(details.phone)) errors.phone = "Enter a valid phone number.";
  if (details.email && !isEmail(details.email)) errors.email = "Enter a valid email address.";
  return errors;
}

export function validateExpiringSoonDays(raw: string) {
  if (isWholeNumberAtLeast(raw, 1) && Number(raw) <= maxExpiringSoonDays) return undefined;
  return `Enter a whole number from 1 to ${maxExpiringSoonDays}.`;
}
