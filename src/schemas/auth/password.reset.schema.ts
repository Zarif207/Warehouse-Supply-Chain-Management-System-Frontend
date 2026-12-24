import { z } from "zod";
import { newPasswordSchema, passwordMismatchMessage } from "@/schemas/auth/password.schema";

export const resetPasswordSchema = z
  .object({ password: newPasswordSchema, confirmPassword: z.string() })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: passwordMismatchMessage,
  });
