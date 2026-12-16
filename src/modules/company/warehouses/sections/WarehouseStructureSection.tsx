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
import { formatCount } from "@/lib/formatNumber";
import { countShelves, getShelves, holdsGoods } from "../warehouse-structure";
import type { TRack, TShelf, TShelfState, TZone } from "../warehouses.types";
import { AddRackDialog, AddShelvesDialog, AddZoneDialog } from "./StructureDialogs";

type TWarehouseStructureSectionProps = {
  initialZones: TZone[];
};

const stateLabels: Record<TShelfState, string> = {
  empty: "Empty",
  "in-use": "In use",
  expiring: "Expiring soon",
  blocked: "Blocked or expired",
};

const stateVariants = {
  empty: "outline",
  "in-use": "neutral",
  expiring: "primary",
  blocked: "error",
} as const;

export function WarehouseStructureSection(props: TWarehouseStructureSectionProps) {
  const { initialZones } = props;
  const [zones, setZones] = useState(initialZones);
  const [isAddingZone, setIsAddingZone] = useState(false);
  const [rackZone, setRackZone] = useState<TZone | null>(null);
  const [shelfRack, setShelfRack] = useState<TRack | null>(null);

  const counts = countShelves(zones);
  const rackCodes = zones.flatMap((zone) => zone.racks.map((rack) => rack.code));

  const updateRack = (rackId: string, change: (rack: TRack) => TRack) =>
    setZones((current) =>
      current.map((zone) => ({
        ...zone,
        racks: zone.racks.map((rack) => (rack.id === rackId ? change(rack) : rack)),
      })),
    );

  const addZone = (name: string) => {
    setZones((current) => [...current, { id: `zone-${Date.now()}`, name, racks: [] }]);
    setIsAddingZone(false);
    toast.success("Zone added", { description: name });
  };

  const addRack = (code: string) => {
    if (!rackZone) return;
    const zoneId = rackZone.id;
    setZones((current) =>
      current.map((zone) =>
        zone.id === zoneId
          ? { ...zone, racks: [...zone.racks, { id: `rack-${Date.now()}`, code, shelves: [] }] }
          : zone,
      ),
    );
    setRackZone(null);
    toast.success("Rack added", { description: code });
  };

  const addShelves = (count: number) => {
    if (!shelfRack) return;
    const { id, code } = shelfRack;
    updateRack(id, (rack) => {
      const start = rack.shelves.length;
      const created: TShelf[] = Array.from({ length: count }, (_, index) => ({
        id: `shelf-${Date.now()}-${index}`,
        code: `${rack.code}-${String(start + index + 1).padStart(2, "0")}`,
        state: "empty",
        pieces: 0,
      }));
      return { ...rack, shelves: [...rack.shelves, ...created] };
    });
    setShelfRack(null);
    toast.success(count === 1 ? "Shelf added" : "Shelves added", {
      description: `${count} in ${code}`,
    });
  };

  const deleteShelf = (rack: TRack, shelf: TShelf) => {
    if (holdsGoods(shelf)) return;
    updateRack(rack.id, (current) => ({
      ...current,
      shelves: current.shelves.filter((item) => item.id !== shelf.id),
    }));
    toast.success("Shelf deleted", { description: shelf.code });
  };

  const deleteRack = (zone: TZone, rack: TRack) => {
    if (rack.shelves.some(holdsGoods)) return;
    setZones((current) =>
      current.map((item) =>
        item.id === zone.id ? { ...item, racks: item.racks.filter((r) => r.id !== rack.id) } : item,
      ),
    );
    toast.success("Rack deleted", { description: rack.code });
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
                  onDeleteRack={() => deleteRack(zone, rack)}
                  onDeleteShelf={(shelf) => deleteShelf(rack, shelf)}
                />
              ))}
            </CardContent>
          </Card>
        ))}
      </section>

      <p className="text-body-sm text-muted">
        {formatCount(getShelves(zones).length)} shelves in total. A shelf that holds goods cannot be
        deleted.
      </p>

      <AddZoneDialog
        open={isAddingZone}
        existingNames={zones.map((zone) => zone.name)}
        onSave={addZone}
        onClose={() => setIsAddingZone(false)}
      />
      <AddRackDialog
        zone={rackZone}
        existingCodes={rackCodes}
        onSave={addRack}
        onClose={() => setRackZone(null)}
      />
      <AddShelvesDialog
        rackCode={shelfRack?.code ?? null}
        onSave={addShelves}
        onClose={() => setShelfRack(null)}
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
