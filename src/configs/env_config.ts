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

// Which `mock-data/api/me.<name>.json` the mock session uses. Development only; lets one person try
// every role without a backend.
export const MOCK_ME_NAMES = [
  "owner",
  "manager",
  "manager-two-companies",
  "staff",
  "sales-rep",
  "supplier",
  "platform-admin",
] as const;
export type TMockMeName = (typeof MOCK_ME_NAMES)[number];

function readMockMe(): TMockMeName {
  const raw = process.env.NEXT_PUBLIC_API_MOCK_ME;
  if (raw === undefined || raw === "") return "owner";
  const found = MOCK_ME_NAMES.find((name) => name === raw);
  if (!found) {
    throw new Error(
      `Invalid environment variable NEXT_PUBLIC_API_MOCK_ME: use one of ${MOCK_ME_NAMES.join(", ")}`,
    );
  }
  return found;
}

export const env = {
  apiMocks: readMocksFlag(),
  mockMe: readMockMe(),
};
