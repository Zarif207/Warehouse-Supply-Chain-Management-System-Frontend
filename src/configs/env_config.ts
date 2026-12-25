import { z } from "zod";

const mocksSchema = z.enum(["on", "off"], {
  error: "NEXT_PUBLIC_API_MOCKS must be 'on' or 'off'",
});

function readMocksFlag() {
  // Mocks never run in a production build, whatever the variable says.
  if (process.env.NODE_ENV === "production") return false;
  const raw = process.env.NEXT_PUBLIC_API_MOCKS;
  if (raw === undefined || raw === "") return false;
  const result = mocksSchema.safeParse(raw);
  if (!result.success) {
    throw new Error(
      `Invalid environment variable NEXT_PUBLIC_API_MOCKS: ${result.error.issues[0].message}`,
    );
  }
  return result.data === "on";
}

export const env = {
  apiMocks: readMocksFlag(),
};
