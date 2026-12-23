import { z } from "zod";

// The backend refuses anything shorter or longer (Better Auth settings).
export const passwordMinLength = 12;
const passwordMaxLength = 128;

export const newPasswordSchema = z
  .string()
  .min(passwordMinLength, `Use at least ${passwordMinLength} characters.`)
  .max(passwordMaxLength, `Use at most ${passwordMaxLength} characters.`);

export const passwordMismatchMessage = "Your passwords do not match. Please check again.";
