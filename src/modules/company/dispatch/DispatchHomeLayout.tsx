"use client";

import { Truck } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, use, useState } from "react";
import { FilterChips } from "@/components/data-table/FilterChips";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { SegmentedControl } from "@/components/SegmentedControl";
import { Skeleton } from "@/components/ui/skeleton";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";
import { countOf } from "@/modules/company/picking/picking-progress";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import {
  buildStops,
  stopKindLabels,
  stopKindTones,
  type TStop,
  type TStopKind,
} from "./dispatch-stops";
import { AssignModal, type TAssignTarget } from "./sections/AssignModal";
import { CityMap } from "./sections/CityMap";
import { LoadFailed } from "./sections/LoadFailed";
import { SendOutModal } from "./sections/SendOutModal";
import { StopCard } from "./sections/StopCard";
import { StopRows } from "./sections/StopRows";
import { useDispatchOrders, useOpenDeliveries } from "./services/dispatch.service.hooks";

type TDispatchHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

const pinFills: Record<TStopKind, string> = {
  road: "fill-info",
  ready: "fill-success",
  waiting: "fill-warning",
  picking: "fill-muted",
};

const views = [
  { value: "map", label: "Map" },
  { value: "list", label: "List" },
] as const;

export function DispatchHomeLayout(props: TDispatchHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<DispatchSkeleton />}>
        <DispatchContent params={params} />
      </Suspense>
    </PageBody>
  );
}

// Staff see the deliveries given to them; the owner and the manager see all and hand them out.
function DispatchContent(props: TDispatchHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role, membership } = useWorkspaceSession();
  const router = useRouter();
  const pathname = usePathname();
  const assignParam = useSearchParams().get("assign");
  const isStaff = role === "staff";
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const deliveries = useOpenDeliveries();
  const packed = useDispatchOrders("PACKED", !isStaff);
  const picking = useDispatchOrders("PICKING", !isStaff);

  const [chip, setChip] = useState("all");
  const [view, setView] = useState<"map" | "list">("map");
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [isLoadingVan, setLoadingVan] = useState(false);
  const [assigning, setAssigning] = useState<TAssignTarget | null>(null);
  // The address changes a moment after the dialog closes; this keeps it from opening again.
  const [closedParam, setClosedParam] = useState<string | null>(null);

  const own = (deliveries.data ?? []).filter(
    (delivery) => !isStaff || delivery.assignedTo?.id === membership.id,
  );
  const stops = buildStops(own, packed.data ?? [], picking.data ?? []);
  const numbers = new Map(stops.map((stop, index) => [stop.key, index + 1]));
  const shown = chip === "all" ? stops : stops.filter((stop) => stop.kind === chip);
  const selected = shown.find((stop) => stop.key === selectedKey) ?? shown[0];
  const ready = own.filter((delivery) => delivery.status === "ASSIGNED");
  const myReady = ready.filter((delivery) => delivery.assignedTo?.id === membership.id);
  const error = deliveries.error ?? packed.error ?? picking.error;
  const isLoading = deliveries.isPending || (!isStaff && (packed.isPending || picking.isPending));
  const countFor = (kind: TStopKind) => stops.filter((stop) => stop.kind === kind).length;

  // The result page of packing links here with the order to give away.
  const target =
    assigning ??
    (assignParam && assignParam !== closedParam && !isStaff
      ? { salesOrderId: assignParam, retryDeliveryId: null }
      : null);
  const closeAssign = () => {
    setAssigning(null);
    setClosedParam(assignParam);
    if (assignParam) router.replace(pathname);
  };
  const assign = (stop: TStop) =>
    setAssigning({
      salesOrderId: stop.salesOrderId,
      retryDeliveryId: stop.delivery?.id ?? null,
    });
  // Under the list on a wide screen, so it covers neither the map nor its legend.
  const card = selected ? (
    <StopCard
      stop={selected}
      number={numbers.get(selected.key) ?? 0}
      companySlug={companySlug}
      memberId={membership.id}
      isStaff={isStaff}
      onSendOut={() => setLoadingVan(true)}
      onAssign={assign}
    />
  ) : null;

  return (
    <>
      <PageHeader
        title={isStaff ? "My deliveries" : "Dispatch"}
        description={isLoading ? <Skeleton className="h-5 w-32" /> : countOf(stops.length, "stop")}
        actions={
          ready.length > 0 ? (
            <BaseButton
              variant={myReady.length > 0 ? "primary" : "secondary"}
              onClick={() => setLoadingVan(true)}
            >
              <Truck aria-hidden="true" />
              {myReady.length > 0 ? "Send out" : "Waiting to leave"}
            </BaseButton>
          ) : undefined
        }
      />
      {error ? (
        <LoadFailed
          error={error}
          companySlug={companySlug}
          onRetry={() => {
            void deliveries.refetch();
            if (!isStaff) {
              void packed.refetch();
              void picking.refetch();
            }
          }}
        />
      ) : (
        <CustomSuspense isLoading={isLoading} fallback={<DispatchSkeleton />}>
          <NoResultFoundWrapper
            data={stops}
            fallback={
              <Panel>
                <EmptyState icon={Truck} title="No deliveries today." />
              </Panel>
            }
          >
            <Panel className="flex flex-wrap items-center justify-between gap-3 px-3 py-2">
              <FilterChips
                label="Deliveries"
                value={chip}
                onChange={setChip}
                chips={[
                  { value: "all", label: "All", count: stops.length },
                  { value: "road", label: stopKindLabels.road, count: countFor("road") },
                  { value: "ready", label: "Ready", count: countFor("ready") },
                  { value: "waiting", label: stopKindLabels.waiting, count: countFor("waiting") },
                ]}
              />
              <SegmentedControl
                label="Show as"
                options={[...views]}
                value={view}
                onChange={setView}
                className="lg:hidden"
              />
            </Panel>
            <div className="grid items-start gap-5 lg:grid-cols-5">
              <div
                className={cn(
                  "flex-col gap-5 lg:col-span-2 lg:flex",
                  view === "list" ? "flex" : "hidden",
                )}
              >
                <Panel className="overflow-hidden">
                  <NoResultFoundWrapper
                    data={shown}
                    fallback={<EmptyState title="Nothing here right now." />}
                  >
                    <StopRows
                      stops={shown}
                      numbers={numbers}
                      selectedKey={selected?.key ?? null}
                      onSelect={setSelectedKey}
                    />
                  </NoResultFoundWrapper>
                </Panel>
                {isDesktop ? card : null}
              </div>
              <Panel
                className={cn(
                  "flex flex-col gap-3 p-3 lg:col-span-3 lg:flex",
                  view !== "map" && "hidden",
                )}
              >
                <CityMap
                  pins={shown.map((stop) => ({
                    key: stop.key,
                    area: stop.area,
                    text: String(numbers.get(stop.key)),
                    name: `${numbers.get(stop.key)}, ${stop.shopName}, ${stopKindLabels[stop.kind]}`,
                    fill: pinFills[stop.kind],
                  }))}
                  selectedKey={selected?.key ?? null}
                  onSelect={setSelectedKey}
                />
                <ul className="flex flex-wrap gap-4 text-caption-sm">
                  {(Object.keys(stopKindLabels) as TStopKind[]).map((kind) => (
                    <li key={kind} className="flex items-center gap-2">
                      <span className={cn("size-3 rounded-full", stopKindTones[kind])} />
                      {stopKindLabels[kind]}
                    </li>
                  ))}
                </ul>
              </Panel>
            </div>
            {isDesktop ? null : card}
          </NoResultFoundWrapper>
        </CustomSuspense>
      )}
      <SendOutModal open={isLoadingVan} ready={ready} onClose={() => setLoadingVan(false)} />
      <AssignModal target={target} onClose={closeAssign} />
    </>
  );
}

function DispatchSkeleton() {
  return (
    <div className="grid gap-5 lg:grid-cols-5" aria-hidden="true">
      <div className="flex flex-col gap-3 lg:col-span-2">
        <Skeleton className="h-16 rounded-md" />
        <Skeleton className="h-16 rounded-md" />
        <Skeleton className="h-16 rounded-md" />
      </div>
      <Skeleton className="h-96 rounded-md lg:col-span-3" />
    </div>
  );
}
