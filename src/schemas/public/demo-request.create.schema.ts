import { z } from "zod";

export const warehouseOptions = ["1", "2 to 5", "Not sure yet"] as const;

export const storeOptions = [
  "Food and drinks",
  "Household goods",
  "Cosmetics and personal care",
  "Online store stock",
  "Something else",
] as const;

export const demoSlots = [
  "Today 16:00",
  "Today 17:30",
  "Monday 10:00",
  "Monday 14:30",
  "Tuesday 11:00",
  "Tuesday 15:00",
] as const;

export const demoRequestSchema = z.object({
  name: z.string().trim().min(1, "Enter your name"),
  email: z.string().trim().pipe(z.email("Enter a valid work email")),
  company: z.string().trim().min(1, "Enter your company"),
  warehouses: z.enum(warehouseOptions),
  stores: z.enum(storeOptions),
  slot: z.enum(demoSlots),
});

export type TDemoRequest = z.infer<typeof demoRequestSchema>;
