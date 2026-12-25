import { z } from "zod";
import { newPasswordSchema } from "@/schemas/auth/password.schema";

// "Not your name or email" (screen 2.1): the password may not be the name, the address or the part
// before the @.
export function isOwnDetail(password: string, name: string, email: string): boolean {
  const plain = (value: string) => value.replace(/\s+/g, "").toLowerCase();
  const typed = plain(password);
  return [name, email, email.split("@")[0]].some(
    (detail) => detail !== "" && plain(detail ?? "") === typed,
  );
}

export const signUpSchema = z
  .object({
    name: z.string().trim().min(1, "Enter your name.").max(120, "Use at most 120 characters."),
    email: z.string().trim().pipe(z.email("Enter a valid email.")),
    password: newPasswordSchema,
  })
  .refine((values) => !isOwnDetail(values.password, values.name, values.email), {
    path: ["password"],
    message: "Do not use your name or email as the password.",
  });
