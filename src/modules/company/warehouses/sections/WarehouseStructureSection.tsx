"use client";

import { MoreHorizontal, Plus, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { StatCard } from "@/components/StatCard";
import { toFieldErrors } from "@/lib/apiError";
import { formatCount } from "@/lib/formatNumber";
import {
  useCreateRack,
  useCreateShelves,
  useCreateZone,
  useDeleteRack,
  useDeleteShelf,
} from "../services/warehouses.service.hooks";
import { countShelves, getNextRackCell, getShelves, holdsGoods } from "../warehouse-structure";
import type { TRack, TShelf, TShelfState, TWarehouseMap, TZone } from "../warehouses.types";
import { AddRackDialog, AddShelvesDialog, AddZoneDialog } from "./StructureDialogs";

type TWarehouseStructureSectionProps = {
  warehouseId: string;
  map: TWarehouseMap;
};

const stateLabels: Record<TShelfState, string> = {
  EMPTY: "Empty",
  IN_USE: "In use",
  EXPIRING: "Expiring soon",
  BLOCKED: "Blocked or expired",
};

const stateVariants = {
  EMPTY: "outline",
  IN_USE: "neutral",
  EXPIRING: "primary",
  BLOCKED: "error",
} as const;

const specialLabels: Record<string, string> = {
  RECEIVING: "Receiving dock",
  QUARANTINE: "Quarantine",
};

export function WarehouseStructureSection(props: TWarehouseStructureSectionProps) {
  const { warehouseId, map } = props;
  const zones = map.zones;
  const [isAddingZone, setIsAddingZone] = useState(false);
  const [rackZone, setRackZone] = useState<TZone | null>(null);
  const [shelfRack, setShelfRack] = useState<TRack | null>(null);
  // The backend message for the open dialog's field, for example a duplicate rack code.
  const [serverError, setServerError] = useState<string>();
  const createZone = useCreateZone(warehouseId);
  const createRack = useCreateRack();
  const createShelves = useCreateShelves();
  const deleteRackMutation = useDeleteRack();
  const deleteShelfMutation = useDeleteShelf();

  const counts = countShelves(zones);

  const closeDialogs = () => {
    setIsAddingZone(false);
    setRackZone(null);
    setShelfRack(null);
    setServerError(undefined);
  };

  // The first field message shows under the dialog field; anything else is a toast.
  const fail = (error: Error) => {
    const first = Object.values(toFieldErrors(error))[0];
    if (first) setServerError(first);
    else toast.error(error.message);
  };

  const addZone = (name: string) =>
    createZone.mutate(name, {
      onSuccess: () => {
        closeDialogs();
        toast.success("Zone added", { description: name });
      },
      onError: fail,
    });

  const addRack = (code: string) => {
    if (!rackZone) return;
    createRack.mutate(
      { zoneId: rackZone.id, code, ...getNextRackCell(rackZone) },
      {
        onSuccess: () => {
          closeDialogs();
          toast.success("Rack added", { description: code });
        },
        onError: fail,
      },
    );
  };

  const addShelves = (count: number) => {
    if (!shelfRack) return;
    const { id, code } = shelfRack;
    createShelves.mutate(
      { rackId: id, count },
      {
        onSuccess: () => {
          closeDialogs();
          toast.success(count === 1 ? "Shelf added" : "Shelves added", {
            description: `${count} in ${code}`,
          });
        },
        onError: fail,
      },
    );
  };

  const deleteShelf = (shelf: TShelf) => {
    if (holdsGoods(shelf)) return;
    deleteShelfMutation.mutate(shelf.id, {
      onSuccess: () => toast.success("Shelf deleted", { description: shelf.code }),
      onError: (error) => toast.error(error.message),
    });
  };

  const deleteRack = (rack: TRack) => {
    if (rack.shelves.some(holdsGoods)) return;
    deleteRackMutation.mutate(rack.id, {
      onSuccess: () => toast.success("Rack deleted", { description: rack.code }),
      onError: (error) => toast.error(error.message),
    });
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Shelves" value={formatCount(counts.total)} hint="In every zone and rack" />
        <StatCard label="In use" value={formatCount(counts.inUse)} hint="Holding goods" />
        <StatCard
          label="Expiring soon"
          value={formatCount(counts.expiring)}
          hint="Check these first"
          isProblem={counts.expiring > 0}
        />
        <StatCard
          label="Blocked or expired"
          value={formatCount(counts.blocked)}
          hint="Nobody can sell these"
          isProblem={counts.blocked > 0}
        />
      </div>

      <section className="flex flex-col gap-4" aria-labelledby="structure-heading">
        <div className="flex items-center justify-between gap-3">
          <h2 id="structure-heading" className="text-title-md">
            Zones, racks and shelves
          </h2>
          <Button onClick={() => setIsAddingZone(true)}>
            <Plus aria-hidden="true" />
            Add zone
          </Button>
        </div>

        {zones.length === 0 && (
          <p className="rounded-md border border-hairline p-6 text-body-sm text-muted">
            This warehouse has no zones yet. Add a zone, then racks and shelves inside it.
          </p>
        )}

        {zones.map((zone) => (
          <Card key={zone.id}>
            <CardHeader className="flex-row items-center justify-between gap-3">
              <CardTitle>{zone.name}</CardTitle>
              <Button variant="secondary" size="sm" onClick={() => setRackZone(zone)}>
                <Plus aria-hidden="true" />
                Add rack
              </Button>
            </CardHeader>
            <CardContent className="flex flex-col gap-6 pt-4">
              {zone.racks.length === 0 && (
                <p className="text-body-sm text-muted">No racks in this zone yet.</p>
              )}
              {zone.racks.map((rack) => (
                <RackBlock
                  key={rack.id}
                  rack={rack}
                  onAddShelves={() => setShelfRack(rack)}
                  onDeleteRack={() => deleteRack(rack)}
                  onDeleteShelf={deleteShelf}
                />
              ))}
            </CardContent>
          </Card>
        ))}
      </section>

      {map.specialLocations.length > 0 && (
        <section className="flex flex-col gap-3" aria-labelledby="special-heading">
          <h2 id="special-heading" className="text-title-md">
            Special locations
          </h2>
          <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
            {map.specialLocations.map((location) => (
              <li
                key={location.id}
                className="flex flex-col gap-1 rounded-sm border border-hairline p-3"
              >
                <span className="text-title-sm">{location.code}</span>
                <span className="text-body-sm text-muted">
                  {specialLabels[location.type] ?? location.type} · {formatCount(location.pieces)}{" "}
                  pieces
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="text-body-sm text-muted">
        {formatCount(getShelves(zones).length)} shelves in total. A shelf that holds goods cannot be
        deleted.
      </p>

      <AddZoneDialog
        open={isAddingZone}
        saving={createZone.isPending}
        serverError={serverError}
        onSave={addZone}
        onClose={closeDialogs}
      />
      <AddRackDialog
        zone={rackZone}
        saving={createRack.isPending}
        serverError={serverError}
        onSave={addRack}
        onClose={closeDialogs}
      />
      <AddShelvesDialog
        rackCode={shelfRack?.code ?? null}
        saving={createShelves.isPending}
        serverError={serverError}
        onSave={addShelves}
        onClose={closeDialogs}
      />
    </div>
  );
}

type TRackBlockProps = {
  rack: TRack;
  onAddShelves: () => void;
  onDeleteRack: () => void;
  onDeleteShelf: (shelf: TShelf) => void;
};

function RackBlock(props: TRackBlockProps) {
  const { rack, onAddShelves, onDeleteRack, onDeleteShelf } = props;
  const rackHoldsGoods = rack.shelves.some(holdsGoods);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-title-sm">
          Rack {rack.code}{" "}
          <span className="text-body-sm text-muted">({rack.shelves.length} shelves)</span>
        </h3>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="icon" size="icon" aria-label={`Actions for rack ${rack.code}`}>
              <MoreHorizontal aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={onAddShelves}>Add shelves</DropdownMenuItem>
            <DropdownMenuItem disabled={rackHoldsGoods} onSelect={onDeleteRack}>
              {rackHoldsGoods ? "Delete rack (holds goods)" : "Delete rack"}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      {rack.shelves.length === 0 ? (
        <p className="text-body-sm text-muted">No shelves yet.</p>
      ) : (
        <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {rack.shelves.map((shelf) => (
            <li
              key={shelf.id}
              className="flex items-start justify-between gap-2 rounded-sm border border-hairline p-3"
            >
              <div className="flex flex-col gap-1">
                <span className="text-title-sm">{shelf.code}</span>
                <Badge variant={stateVariants[shelf.state]} className="w-fit">
                  {stateLabels[shelf.state]}
                </Badge>
                <span className="text-body-sm text-muted">{formatCount(shelf.pieces)} pieces</span>
              </div>
              <Button
                variant="icon"
                size="icon"
                aria-label={
                  holdsGoods(shelf)
                    ? `Shelf ${shelf.code} holds goods and cannot be deleted`
                    : `Delete shelf ${shelf.code}`
                }
                disabled={holdsGoods(shelf)}
                onClick={() => onDeleteShelf(shelf)}
              >
                <X aria-hidden="true" />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
