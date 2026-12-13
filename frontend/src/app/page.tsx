import { Suspense } from "react";
import { apiFetch, type HealthResponse } from "@/lib/api";

async function ApiStatus() {
  let online = false;
  try {
    const data = await apiFetch<HealthResponse>("/api/health", { cache: "no-store" });
    online = data.status === "ok";
  } catch {
    online = false;
  }

  return (
    <StatusBadge color={online ? "bg-emerald-500" : "bg-red-500"}>
      API: {online ? "online" : "offline"}
    </StatusBadge>
  );
}

function StatusBadge({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-1.5 text-sm dark:border-white/15">
      <span className={`h-2 w-2 rounded-full ${color}`} />
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 text-center">
      <h1 className="text-5xl font-semibold tracking-tight">StockFlow</h1>
      <p className="max-w-md text-foreground/70">Warehouse &amp; Supply Chain Management System</p>
      <Suspense fallback={<StatusBadge color="bg-gray-400">API: checking…</StatusBadge>}>
        <ApiStatus />
      </Suspense>
    </main>
  );
}
