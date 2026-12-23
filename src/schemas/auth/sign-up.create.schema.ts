import { z } from "zod";
import { newPasswordSchema, passwordMismatchMessage } from "@/schemas/auth/password.schema";

export const signUpSchema = z
  .object({
    name: z.string().trim().min(1, "Enter your name."),
    email: z.string().trim().pipe(z.email("Enter a valid work email.")),
    password: newPasswordSchema,
    confirmPassword: z.string(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: passwordMismatchMessage,
  });
