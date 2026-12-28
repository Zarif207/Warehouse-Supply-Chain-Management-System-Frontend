"use client";

import { Sparkles } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Drawer } from "@/components/reusable-components/overlays/drawer/Drawer";
import { Skeleton } from "@/components/ui/skeleton";
import { env } from "@/configs/env_config";
import { isApiError } from "@/lib/apiError";
import { useWarehouseScope } from "@/modules/company/workspace-shell/warehouse-scope";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { AssistantSection } from "./sections/AssistantSection";
import { useAssistant, useAssistantHistory } from "./services/assistant.service.hooks";

type TAssistantDrawerProps = { open: boolean; onOpenChange: (open: boolean) => void };

export function AssistantDrawer(props: TAssistantDrawerProps) {
  const { open, onOpenChange } = props;
  const { role } = useWorkspaceSession();
  const { warehouseId, warehouses } = useWarehouseScope();
  const pathname = usePathname();
  const page = pathname.endsWith("/ai-assistant")
    ? "dashboard"
    : (pathname.split("/")[3]?.replaceAll("-", " ") ?? "dashboard");
  const warehouse =
    warehouses.find((row) => row.id === warehouseId)?.name ?? "All available warehouses";
  if (role === "staff") return null;
  return (
    <Drawer open={open} onOpenChange={onOpenChange} initialPageId="assistant">
      <Drawer.Page
        id="assistant"
        title="Assistant"
        description={`Looking at ${page} · ${warehouse}`}
      >
        <Drawer.Body>
          <AssistantContent />
        </Drawer.Body>
      </Drawer.Page>
    </Drawer>
  );
}

export function WorkspaceAssistant() {
  const { role } = useWorkspaceSession();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  if (role === "staff" || pathname.endsWith("/ai-assistant")) return null;
  return (
    <>
      <BaseButton
        size="icon"
        variant="ghost"
        aria-label="Open assistant"
        onClick={() => setOpen(true)}
        className="text-primary"
      >
        <Sparkles aria-hidden="true" />
      </BaseButton>
      <AssistantDrawer open={open} onOpenChange={setOpen} />
    </>
  );
}

function AssistantContent() {
  const { activeCompany, role } = useWorkspaceSession();
  const base = `/workspace/${activeCompany.slug}`;
  // The supplied demo history and answers are company-wide, not warehouse scoped.
  const canAsk = role !== "staff" && (!env.apiMocks || role === "owner");
  const assistantQuery = useAssistant(canAsk);
  const historyQuery = useAssistantHistory(canAsk);
  if (role === "staff") return <AccessDenied backHref={`${base}/dashboard`} />;
  if (!canAsk)
    return (
      <ErrorState
        title="Assistant sample unavailable"
        message="The supplied demo answers are not warehouse-scoped. A connected assistant API is required for managers."
      />
    );
  const error = assistantQuery.error ?? historyQuery.error;
  if (error) {
    if (isApiError(error) && error.kind === "forbidden")
      return <AccessDenied backHref={`${base}/dashboard`} />;
    return (
      <ErrorState
        message={error.message}
        onRetry={() => {
          void assistantQuery.refetch();
          void historyQuery.refetch();
        }}
      />
    );
  }
  if (!assistantQuery.data || !historyQuery.data) return <Skeleton className="h-64 w-full" />;
  return (
    <AssistantSection assistant={assistantQuery.data} history={historyQuery.data} base={base} />
  );
}
