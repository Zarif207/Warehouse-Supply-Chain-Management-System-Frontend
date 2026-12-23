import { z } from "zod";

const limitMessage = "Enter a limit of 0 or more, with at most 2 decimals.";
const daysMessage = "Enter a whole number from 0 to 365.";

// Turns the typed text into the body of `PATCH /shops/{id}/credit-terms`.
export const creditTermsSchema = z.object({
  creditLimit: z
    .string()
    .trim()
    .regex(/^\d{1,12}(\.\d{1,2})?$/, limitMessage)
    .transform((value) => Number(value).toFixed(2)),
  paymentTermsDays: z
    .string()
    .trim()
    .regex(/^\d{1,3}$/, daysMessage)
    .transform(Number)
    .refine((days) => days <= 365, daysMessage),
});
export type TCreditTerms = z.infer<typeof creditTermsSchema>;
