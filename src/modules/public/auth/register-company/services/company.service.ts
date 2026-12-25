import { z } from "zod";
import { apiClient } from "@/lib/apiClient";

const createdSchema = z.object({
  company: z.object({ id: z.string(), name: z.string(), slug: z.string() }),
});
export type TCreatedCompany = z.infer<typeof createdSchema>["company"];

export type TNewCompany = { name: string; address?: string; city?: string; phone?: string };

// Creates the company and starts its trial.
export async function createCompany(input: TNewCompany): Promise<TCreatedCompany> {
  const { data } = await apiClient("/companies", {
    method: "POST",
    body: input,
    schema: createdSchema,
  });
  return data.company;
}
