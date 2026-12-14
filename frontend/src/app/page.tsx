import { Suspense } from "react";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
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
    <StatusBadge color={online ? "bg-emerald-600" : "bg-red-600"}>
      API: {online ? "online" : "offline"}
    </StatusBadge>
  );
}

function StatusBadge({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs text-steel">
      <span className={`h-2 w-2 rounded-full ${color}`} />
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero
          status={
            <Suspense fallback={<StatusBadge color="bg-steel/40">API: checking…</StatusBadge>}>
              <ApiStatus />
            </Suspense>
          }
        />
      </main>
    </>
  );
}
