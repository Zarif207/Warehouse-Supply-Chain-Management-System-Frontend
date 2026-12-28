"use client";

import { Truck, Warehouse } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, use, useState, type ReactNode } from "react";
import { Avatar } from "@/components/Avatar";
import { TruckMark } from "@/components/art/TruckMark";
import { FilterChips } from "@/components/data-table/FilterChips";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { SegmentedControl } from "@/components/SegmentedControl";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { countOf } from "@/modules/company/picking/picking-progress";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import {
  buildStops,
  isPickedAgain,
  stopKindLabels,
  stopKindTones,
  stopLabel,
  type TStop,
  type TStopKind,
} from "./dispatch-stops";
import { AssignModal, type TAssignTarget } from "./sections/AssignModal";
import { CityMap } from "./sections/CityMap";
import { LoadFailed } from "./sections/LoadFailed";
import { NotDeliveredDrawer } from "./sections/NotDeliveredDrawer";
import type { TDelivery } from "./dispatch.types";
import { SendOutModal } from "./sections/SendOutModal";
import { StopCard } from "./sections/StopCard";
import { StopRows } from "./sections/StopRows";
import {
  useDeliveryPeople,
  useDispatchOrders,
  useOpenDeliveries,
} from "./services/dispatch.service.hooks";

type TDispatchHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

const pinFills: Record<TStopKind, string> = {
  road: "fill-info",
  ready: "fill-success",
  waiting: "fill-primary",
  picking: "fill-muted",
};

const views = [
  { value: "map", label: "Map" },
  { value: "list", label: "By person" },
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

  const deliveries = useOpenDeliveries();
  const packed = useDispatchOrders("PACKED", !isStaff);
  const picking = useDispatchOrders("PICKING", !isStaff);
  const people = useDeliveryPeople(!isStaff);

  const [chip, setChip] = useState("all");
  const [view, setView] = useState<"map" | "list">("map");
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [isLoadingVan, setLoadingVan] = useState(false);
  const [retrying, setRetrying] = useState<TDelivery | null>(null);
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
  // The drawn map has one warehouse; it is named when every record comes from the same one.
  const houses = new Set(
    [...own, ...(packed.data ?? []), ...(picking.data ?? [])].map((item) => item.warehouse.name),
  );
  const warehouseName = houses.size === 1 ? [...houses][0] : undefined;
  const ready = own.filter(
    (delivery) => delivery.status === "ASSIGNED" && !isPickedAgain(delivery),
  );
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
  const assign = (stop: TStop) => {
    if (stop.delivery?.status === "FAILED") {
      setRetrying(stop.delivery);
      return;
    }
    setAssigning({ salesOrderId: stop.salesOrderId, retryDeliveryId: null });
  };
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
          <div className="flex flex-wrap items-center gap-3">
            <SegmentedControl
              label="Show as"
              options={[...views]}
              value={view}
              onChange={setView}
            />
            {ready.length > 0 ? (
              <BaseButton
                variant={myReady.length > 0 ? "primary" : "secondary"}
                onClick={() => setLoadingVan(true)}
              >
                <Truck />
                {myReady.length > 0 ? "Send out" : "Waiting to leave"}
              </BaseButton>
            ) : null}
          </div>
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
            {view === "map" ? (
              <div className="grid items-stretch gap-4 lg:grid-cols-5">
                <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
                  <Panel className="overflow-hidden p-2">
                    <FilterChips
                      isWrapping
                      label="Deliveries"
                      value={chip}
                      onChange={setChip}
                      chips={[
                        { value: "all", label: "All", count: stops.length },
                        { value: "road", label: stopKindLabels.road, count: countFor("road") },
                        { value: "ready", label: "Ready", count: countFor("ready") },
                        {
                          value: "waiting",
                          label: stopKindLabels.waiting,
                          count: countFor("waiting"),
                        },
                      ]}
                    />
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
                  {card}
                </div>
                <Panel className="flex flex-col gap-3 p-3 lg:col-span-3">
                  <CityMap
                    className="flex-1"
                    warehouseName={warehouseName}
                    pins={shown.map((stop) => ({
                      key: stop.key,
                      area: stop.area,
                      text: String(numbers.get(stop.key)),
                      name: `${numbers.get(stop.key)}, ${stop.shopName}, ${stopLabel(stop)}`,
                      fill: pinFills[stop.kind],
                      isBig: stop.key === selected?.key,
                      caption: stop.key === selected?.key ? stop.shopName : undefined,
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
            ) : (
              <Panel className="flex flex-col gap-3 p-4">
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
                {people.error && !isStaff ? (
                  <p className="text-body-sm text-muted">
                    List of available people could not be loaded. Existing assignments are shown.
                  </p>
                ) : null}
                <ByPerson
                  stops={shown}
                  allStops={stops}
                  people={people.data ?? []}
                  numbers={numbers}
                  renderCard={(stop) => (
                    <StopCard
                      key={stop.key}
                      stop={stop}
                      number={numbers.get(stop.key) ?? 0}
                      companySlug={companySlug}
                      memberId={membership.id}
                      isStaff={isStaff}
                      onSendOut={() => setLoadingVan(true)}
                      onAssign={assign}
                      compact
                    />
                  )}
                />
              </Panel>
            )}
          </NoResultFoundWrapper>
        </CustomSuspense>
      )}
      <SendOutModal open={isLoadingVan} ready={ready} onClose={() => setLoadingVan(false)} />
      <AssignModal target={target} onClose={closeAssign} />
      <NotDeliveredDrawer
        delivery={retrying}
        retryOnly
        open={retrying !== null}
        onClose={() => setRetrying(null)}
      />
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

function ByPerson(props: {
  stops: TStop[];
  allStops: TStop[];
  people: { id: string; name: string }[];
  numbers: Map<string, number>;
  renderCard: (stop: TStop) => ReactNode;
}) {
  const { stops, allStops, people, renderCard } = props;
  const peopleById = new Map(people.map((person) => [person.id, person.name]));
  for (const stop of allStops) {
    const member = stop.delivery?.assignedTo;
    if (member) peopleById.set(member.id, member.name);
  }
  const warehouse = stops.filter(
    (stop) => stop.kind === "waiting" || stop.kind === "picking" || !stop.delivery?.assignedTo,
  );
  return (
    <div className="flex flex-col gap-3">
      {warehouse.length > 0 ? (
        <section className="grid items-center gap-4 rounded-md bg-primary-soft p-4 lg:grid-cols-5">
          <div>
            <Warehouse className="size-12 rounded-md bg-canvas p-2 text-primary-text" />
            <h2 className="mt-2 text-title-md">At the warehouse</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2 lg:col-span-4">{warehouse.map(renderCard)}</div>
        </section>
      ) : null}
      {[...peopleById].map(([id, name]) => {
        const assigned = stops.filter(
          (stop) =>
            stop.delivery?.assignedTo?.id === id && (stop.kind === "road" || stop.kind === "ready"),
        );
        const allAssigned = allStops.filter(
          (stop) =>
            stop.delivery?.assignedTo?.id === id && (stop.kind === "road" || stop.kind === "ready"),
        );
        if (!assigned.length && allAssigned.length) return null;
        return (
          <Panel key={id} className="grid items-center gap-4 p-4 shadow-card lg:grid-cols-5">
            <div className="flex flex-col gap-2">
              <Avatar name={name} />
              <h2 className="text-title-md">{name}</h2>
              <p className="text-caption-sm text-muted">
                {allAssigned.length
                  ? countOf(allAssigned.length, "delivery").replace("deliverys", "deliveries")
                  : "Free"}
                {allAssigned.length
                  ? `: ${[...new Set(allAssigned.map((stop) => stop.area).filter(Boolean))].join(", ")}`
                  : ""}
              </p>
            </div>
            <div className="flex flex-col gap-4 lg:col-span-4">
              {assigned.length ? (
                <div className="grid gap-3 md:grid-cols-2">{assigned.map(renderCard)}</div>
              ) : (
                <p className="text-body-sm text-muted">Nothing to deliver yet</p>
              )}
              <div className="relative mt-4 h-4 rounded-xs bg-hairline">
                <div className="road h-4 opacity-20" />
                <TruckMark
                  first="fill-primary"
                  second="fill-ink"
                  wheel="stroke-ink"
                  className={cn(
                    "absolute bottom-0 w-16",
                    assigned.some((stop) => stop.kind === "road") ? "left-1/3" : "left-2",
                  )}
                />
              </div>
            </div>
          </Panel>
        );
      })}
    </div>
  );
}
