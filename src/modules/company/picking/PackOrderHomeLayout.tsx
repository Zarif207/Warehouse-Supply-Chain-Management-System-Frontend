"use client";

import { ClipboardList, PackageCheck } from "lucide-react";
import { Suspense, use, useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { countOf } from "./picking-progress";
import type { TPacking, TPickOrder } from "./picking.types";
import { LoadFailed } from "./sections/LoadFailed";
import { PackBoard } from "./sections/PackBoard";
import { PackedModal } from "./sections/PackedModal";
import { usePacking, usePackOrder, usePickOrder } from "./services/picking.service.hooks";

type TPackOrderHomeLayoutProps = {
  params: Promise<{ companySlug: string; salesOrderId: string }>;
};

export function PackOrderHomeLayout(props: TPackOrderHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<PackSkeleton />}>
        <PackOrderContent params={params} />
      </Suspense>
    </PageBody>
  );
}

function PackOrderContent(props: TPackOrderHomeLayoutProps) {
  const { params } = props;
  const { companySlug, salesOrderId } = use(params);
  const { role } = useWorkspaceSession();
  const packing = usePacking(salesOrderId);
  const order = usePickOrder(salesOrderId);
  // Held here, above the board: packing changes what the page shows below.
  const pack = usePackOrder();
  const [packed, setPacked] = useState<TPickOrder | null>(null);
  const error = packing.error ?? order.error;
  const isLoading = packing.isPending || order.isPending;
  const pieces = packing.data?.lines.reduce((sum, line) => sum + line.quantity, 0) ?? 0;

  return (
    <>
      <PageHeader
        title={packing.data ? `Pack for ${packing.data.shop.name}` : "Pack an order"}
        crumbs={[{ label: "Orders to pick", href: `/workspace/${companySlug}/picking` }]}
        description={
          packing.data ? (
            <>
              {packing.data.salesOrder.soNumber}, {countOf(pieces, "piece")}.
              <span className="hidden sm:inline">
                {" "}
                Scan every piece as it goes into the box. A wrong product beeps.
              </span>
            </>
          ) : isLoading ? (
            <Skeleton className="h-5 w-48" />
          ) : undefined
        }
      />
      {error ? (
        <LoadFailed
          error={error}
          companySlug={companySlug}
          onRetry={() => {
            void packing.refetch();
            void order.refetch();
          }}
        />
      ) : (
        <CustomSuspense isLoading={isLoading} fallback={<PackSkeleton />}>
          <PackOrderBody
            companySlug={companySlug}
            packing={packing.data}
            order={order.data}
            isPacking={pack.isPending}
            isPacked={packed !== null}
            errorMessage={pack.error?.message ?? ""}
            onPack={(lines) =>
              pack.mutate({ salesOrderId, lines }, { onSuccess: (result) => setPacked(result) })
            }
          />
        </CustomSuspense>
      )}
      <PackedModal
        order={packed}
        companySlug={companySlug}
        canAssign={role !== "staff"}
        pieces={pieces}
        lines={packing.data?.lines ?? []}
        onClose={() => setPacked(null)}
      />
    </>
  );
}

type TPackOrderBodyProps = {
  companySlug: string;
  packing: TPacking | undefined;
  order: TPickOrder | undefined;
  isPacking: boolean;
  isPacked: boolean;
  errorMessage: string;
  onPack: (lines: { salesOrderItemId: string; scanned: number }[]) => void;
};

function PackOrderBody(props: TPackOrderBodyProps) {
  const { companySlug, packing, order, isPacking, isPacked, errorMessage, onPack } = props;
  if (!packing || !order) return null;

  const base = `/workspace/${companySlug}`;
  const pickHref = `${base}/picking/${order.id}`;
  const invoice = order.invoices.find((item) => item.isCurrent);

  if (!isPacked && order.status !== "PICKING" && order.status !== "CONFIRMED") {
    return (
      <Panel>
        <EmptyState
          icon={PackageCheck}
          title={
            order.status === "PENDING" ? "This order is not confirmed yet." : "Already packed."
          }
          description={
            invoice ? `Invoice ${invoice.invoiceNumber} belongs to this order.` : undefined
          }
          action={
            <>
              {invoice ? (
                <Button asChild variant="secondary" className="w-full sm:w-auto">
                  <Link href={`${base}/invoices/${invoice.id}`}>Open the invoice</Link>
                </Button>
              ) : null}
              <Button asChild className="w-full sm:w-auto">
                <Link href={`${base}/picking`}>Back to orders to pick</Link>
              </Button>
            </>
          }
        />
      </Panel>
    );
  }

  if (packing.lines.every((line) => line.picked === 0)) {
    return (
      <Panel>
        <EmptyState
          icon={ClipboardList}
          title="Nothing is picked yet."
          action={
            <Button asChild>
              <Link href={pickHref}>Pick this order</Link>
            </Button>
          }
        />
      </Panel>
    );
  }

  return (
    <PackBoard
      packing={packing}
      order={order}
      pickHref={pickHref}
      isPacking={isPacking}
      isPacked={isPacked}
      errorMessage={errorMessage}
      onPack={onPack}
    />
  );
}

function PackSkeleton() {
  return (
    <div className="grid gap-5 lg:grid-cols-5" aria-hidden="true">
      <Skeleton className="h-96 rounded-md lg:col-span-3" />
      <Skeleton className="h-72 rounded-md lg:col-span-2" />
    </div>
  );
}
