"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { FormError } from "@/components/form/FormField";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Drawer } from "@/components/reusable-components/overlays/drawer/Drawer";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { isApiError } from "@/lib/apiError";
import {
  getFloorRacks,
  getFloorZones,
  nextRackCode,
  nextZoneName,
  shelfCodes,
  SHELVES_PER_RACK,
  type TDraftRack,
  type TDraftZone,
  type TFloorRack,
} from "../floor-draft";
import { useSaveFloor } from "../services/warehouses.service.hooks";
import type { TFloorDone } from "../services/warehouses.service";
import type { TWarehouseMap } from "../warehouses.types";
import { AddZoneModal } from "./AddZoneModal";
import { FloorGrid } from "./FloorGrid";
import { NewRackFields, ShelfCodes, ShelfStepper } from "./RackPanel";

type TFloorEditorProps = { map: TWarehouseMap; base: string; canEdit: boolean };

export function FloorEditor(props: TFloorEditorProps) {
  const { map, base, canEdit } = props;
  const [draftZones, setDraftZones] = useState<TDraftZone[]>([]);
  const [draftRacks, setDraftRacks] = useState<TDraftRack[]>([]);
  // More shelves for racks that exist already, by rack id.
  const [extra, setExtra] = useState<Record<string, number>>({});
  const [selectedRef, setSelectedRef] = useState<string | null>(null);
  const [codeErrors, setCodeErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [isAddingZone, setAddingZone] = useState(false);
  const saveFloor = useSaveFloor(map.warehouse.id);
  const isWide = useMediaQuery("(min-width: 1024px)");

  const zones = getFloorZones(map, draftZones);
  const racks = getFloorRacks(map, draftRacks, draftZones);
  const resolveZone = (ref: string) => draftZones.find((zone) => zone.ref === ref)?.id ?? ref;
  const changes =
    draftRacks.length +
    Object.keys(extra).length +
    draftZones.filter((zone) => zone.id === undefined).length;

  const draftRack = draftRacks.find((rack) => rack.ref === selectedRef);
  const savedRack = racks.find((rack) => rack.ref === selectedRef && !rack.isNew);

  const changeRack = (ref: string, change: Partial<TDraftRack>) => {
    setDraftRacks((current) =>
      current.map((rack) => (rack.ref === ref ? { ...rack, ...change } : rack)),
    );
    setCodeErrors((current) => ({ ...current, [ref]: "" }));
    setFormError("");
  };

  const removeRack = (ref: string) => {
    setDraftRacks((current) => current.filter((rack) => rack.ref !== ref));
    setSelectedRef(null);
  };

  const addZone = (name: string) => {
    setDraftZones((current) => [...current, { ref: crypto.randomUUID(), name }]);
    setSelectedRef(null);
  };

  const place = (gridX: number, gridY: number) => {
    // The new rack joins the zone in hand: the selected rack's, a new empty one, or the nearest.
    const emptyZone = zones.findLast((zone) => !racks.some((rack) => rack.zoneRef === zone.ref));
    const near = racks.findLast((rack) => rack.gridY === gridY) ?? racks.at(-1);
    const inHand =
      racks.find((rack) => rack.ref === selectedRef)?.zoneRef ?? emptyZone?.ref ?? near?.zoneRef;
    const zone = zones.find((item) => item.ref === inHand) ?? {
      ref: crypto.randomUUID(),
      name: nextZoneName(zones),
    };
    if (!zones.includes(zone)) setDraftZones((current) => [...current, zone]);
    const ref = crypto.randomUUID();
    setDraftRacks((current) => [
      ...current,
      {
        ref,
        zoneRef: zone.ref,
        code: nextRackCode(zone.name, racks),
        gridX,
        gridY,
        shelves: SHELVES_PER_RACK,
      },
    ]);
    setSelectedRef(ref);
    setFormError("");
  };

  const save = () => {
    const empty = draftRacks.find((rack) => rack.id === undefined && !rack.code.trim());
    if (empty) {
      setCodeErrors({ [empty.ref]: "Enter a rack code." });
      setSelectedRef(empty.ref);
      return;
    }
    setFormError("");
    const done: TFloorDone = { zoneIds: {}, rackIds: {}, racks: [], extra: [] };
    // What reached the server leaves the draft, so a second try sends only the rest.
    const keepTheRest = () => {
      setDraftZones((current) =>
        current.map((zone) => ({ ...zone, id: done.zoneIds[zone.ref] ?? zone.id })),
      );
      setDraftRacks((current) =>
        current
          .filter((rack) => !done.racks.includes(rack.ref))
          .map((rack) => ({ ...rack, id: done.rackIds[rack.ref] ?? rack.id })),
      );
      setExtra((current) =>
        Object.fromEntries(
          Object.entries(current).filter(([rackId]) => !done.extra.includes(rackId)),
        ),
      );
    };
    const work = {
      zones: draftZones.filter((zone) => zone.id === undefined),
      racks: draftRacks.map((rack) => ({ ...rack, code: rack.code.trim() })),
      extra: Object.entries(extra),
    };
    saveFloor.mutate(
      { work, done },
      {
        onSuccess: () => {
          keepTheRest();
          setSelectedRef(null);
          toast.success("The floor is saved");
        },
        onError: (error) => {
          keepTheRest();
          const message = isApiError(error)
            ? error.message
            : "Something went wrong. Please try again.";
          const ref = done.failedRack;
          if (ref) setSelectedRef(ref);
          if (ref && isApiError(error) && error.kind === "conflict") {
            setCodeErrors({ [ref]: message });
          } else {
            setFormError(message);
          }
        },
      },
    );
  };

  const panel = draftRack ? (
    <NewRackFields
      rack={draftRack}
      zones={zones}
      zoneRef={resolveZone(draftRack.zoneRef)}
      codeError={codeErrors[draftRack.ref] || undefined}
      onChange={(change) => changeRack(draftRack.ref, change)}
      onRemove={() => removeRack(draftRack.ref)}
    />
  ) : savedRack ? (
    <SavedRackFields
      rack={savedRack}
      count={extra[savedRack.ref] ?? 0}
      onChange={(count) =>
        setExtra((current) => {
          const next = { ...current };
          if (count > 0) next[savedRack.ref] = count;
          else delete next[savedRack.ref];
          return next;
        })
      }
    />
  ) : null;
  const panelTitle = draftRack
    ? "New rack"
    : savedRack
      ? `Rack ${savedRack.code}`
      : "No rack chosen";

  return (
    <>
      <PageHeader
        title="Zones and shelves"
        crumbs={[
          { label: "Warehouses", href: `${base}/warehouses` },
          { label: map.warehouse.name, href: `${base}/warehouses/${map.warehouse.id}` },
        ]}
        description={
          canEdit
            ? "Tap a free place on the floor to put a rack there."
            : "Only the owner and managers change the floor."
        }
        actions={
          canEdit ? (
            <>
              <BaseButton variant="secondary" onClick={() => setAddingZone(true)}>
                <Plus aria-hidden="true" />
                Add a zone
              </BaseButton>
              <BaseButton onClick={save} isLoading={saveFloor.isPending} disabled={changes === 0}>
                Save changes
              </BaseButton>
            </>
          ) : undefined
        }
      />
      <FormError message={formError} />

      <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
        <Panel className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-6">
          <FloorGrid
            zones={zones}
            racks={racks}
            selectedRef={selectedRef}
            isReadOnly={!canEdit}
            onSelect={setSelectedRef}
            onPlace={place}
          />
          <NewZonesNote
            zones={zones.filter((zone) => !racks.some((r) => r.zoneRef === zone.ref))}
          />
        </Panel>
        <ShowIf condition={canEdit && isWide}>
          <Panel aria-label={panelTitle} className="flex w-80 shrink-0 flex-col gap-5 p-6">
            <h2 className="text-display-sm">{panelTitle}</h2>
            {panel ?? (
              <p className="text-body-sm text-muted">
                Tap a free place for a new rack, or a rack to add shelves to it.
              </p>
            )}
          </Panel>
        </ShowIf>
      </div>

      <ShowIf condition={canEdit && !isWide}>
        <Drawer
          open={panel !== null}
          onOpenChange={(open) => !open && setSelectedRef(null)}
          initialPageId="rack"
        >
          <Drawer.Page id="rack" title={panelTitle}>
            <Drawer.Body>{panel}</Drawer.Body>
            <Drawer.Footer>
              <BaseButton onClick={() => setSelectedRef(null)}>Done</BaseButton>
            </Drawer.Footer>
          </Drawer.Page>
        </Drawer>
      </ShowIf>

      <AddZoneModal
        isOpen={isAddingZone}
        suggestion={nextZoneName(zones)}
        taken={zones.map((zone) => zone.name)}
        onAdd={addZone}
        onClose={() => setAddingZone(false)}
      />
    </>
  );
}

// Zones that have no rack yet are not on the floor, so they are named under it.
function NewZonesNote(props: { zones: { ref: string; name: string }[] }) {
  const { zones } = props;
  if (zones.length === 0) return null;
  return (
    <p className="text-body-sm text-muted">
      Without a rack yet: {zones.map((zone) => zone.name).join(", ")}.
    </p>
  );
}

type TSavedRackFieldsProps = {
  rack: TFloorRack;
  count: number;
  onChange: (count: number) => void;
};

function SavedRackFields(props: TSavedRackFieldsProps) {
  const { rack, count, onChange } = props;
  return (
    <>
      <p className="text-body-sm text-muted">
        It has {rack.shelves} shelves. Choose how many to add.
      </p>
      <ShelfStepper value={count} min={0} onChange={onChange} />
      <ShelfCodes codes={shelfCodes(rack.code, rack.shelves, count)} />
    </>
  );
}
