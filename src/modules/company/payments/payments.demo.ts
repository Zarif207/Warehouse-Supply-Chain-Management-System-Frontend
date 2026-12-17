import type { TCollector } from "./payments.types";

// DEMO DATA: no backend contract exists for payments yet. Replace with a module service and hook
// (see .ai/rules/api.md). Never use it in production.
export const demoCollectors: TCollector[] = [
  { id: "k-1", name: "Rumana (SR)", detail: "1 payment · Happy Corner", amount: 6000 },
  { id: "k-2", name: "Habib (staff)", detail: "3 deliveries today", amount: 12800 },
];
