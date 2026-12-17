import type { THealthCheck } from "./system-health.types";

// DEMO DATA: no backend contract exists for system health yet. Replace with a module service and hook
// (see .ai/rules/api.md). Never use it in production.
export const demoHealth: THealthCheck[] = [
  { id: "api", name: "API", status: "operational", detail: "Responding in 120 ms" },
  { id: "database", name: "Database", status: "operational", detail: "All connections healthy" },
  { id: "email", name: "Email service", status: "degraded", detail: "Some emails are delayed" },
  {
    id: "ai",
    name: "AI service",
    status: "operational",
    detail: "38 of about 50 daily requests used",
  },
];
