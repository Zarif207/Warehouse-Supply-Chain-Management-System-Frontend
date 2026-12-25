"use client";

import { Plus } from "lucide-react";
import { Suspense, use, useState } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ListState } from "@/components/data-table/ListState";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { NewWarehouseDrawer } from "./sections/NewWarehouseDrawer";
import { WarehouseCards, WarehouseCardsSkeleton } from "./sections/WarehouseCards";
import { useWarehouses } from "./services/warehouses.service.hooks";

type TWarehousesHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function WarehousesHomeLayout(props: TWarehousesHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<WarehouseCardsSkeleton />}>
        <WarehousesContent params={params} />
      </Suspense>
    </PageBody>
  );
}

function WarehousesContent(props: TWarehousesHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role } = useWorkspaceSession();
  const query = useWarehouses(role !== "staff");
  const [isAdding, setAdding] = useState(false);
  const base = `/workspace/${companySlug}`;
  const isOwner = role === "owner";

  // The list is for the owner and, with their own warehouses, for a manager.
  if (role === "staff") {
    return (
      <Panel>
        <AccessDenied backHref={`${base}/receiving`} />
      </Panel>
    );
  }

  const warehouses = query.data ?? [];
  const startAdding = () => setAdding(true);

  return (
    <>
      <PageHeader
        title="Warehouses"
        actions={
          isOwner ? (
            <BaseButton onClick={startAdding}>
              <Plus aria-hidden="true" />
              New warehouse
            </BaseButton>
          ) : undefined
        }
      />
      <ListState
        query={query}
        rows={warehouses}
        isFramed
        deniedHref={`${base}/dashboard`}
        skeleton={<WarehouseCardsSkeleton />}
        empty={
          <EmptyState
            art="/website/warehouses.svg"
            title={isOwner ? "Add your first warehouse" : "No warehouse yet"}
            description={
              isOwner
                ? "Stock, orders and people all belong to a warehouse."
                : "The owner has not given you a warehouse yet."
            }
            action={
              isOwner ? <BaseButton onClick={startAdding}>New warehouse</BaseButton> : undefined
            }
          />
        }
      >
        <WarehouseCards
          warehouses={warehouses}
          base={base}
          onAdd={isOwner ? startAdding : undefined}
        />
      </ListState>
      <ShowIf condition={isOwner}>
        <NewWarehouseDrawer isOpen={isAdding} onClose={() => setAdding(false)} base={base} />
      </ShowIf>
    </>
  );
}
