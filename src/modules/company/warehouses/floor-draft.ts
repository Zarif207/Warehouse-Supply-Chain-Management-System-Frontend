import type { TWarehouseMap } from "./warehouses.types";

// What the floor editor holds until "Save changes": new zones, new racks and extra shelves.
export type TDraftZone = { ref: string; name: string; id?: string };

export type TDraftRack = {
  ref: string;
  // The id of a saved zone, or the `ref` of a new one.
  zoneRef: string;
  code: string;
  gridX: number;
  gridY: number;
  shelves: number;
  // Set when the rack is saved and only its shelves are still missing.
  id?: string;
};

export type TFloorZone = { ref: string; name: string };

export type TFloorRack = {
  ref: string;
  zoneRef: string;
  code: string;
  gridX: number;
  gridY: number;
  shelves: number;
  isNew: boolean;
};

export const SHELVES_PER_RACK = 4;
export const MAX_SHELVES = 50;

export function getFloorZones(map: TWarehouseMap, draftZones: TDraftZone[]): TFloorZone[] {
  const saved = map.zones.map((zone) => ({ ref: zone.id, name: zone.name }));
  const added = draftZones
    .filter((zone) => !map.zones.some((item) => item.id === zone.id))
    .map((zone) => ({ ref: zone.id ?? zone.ref, name: zone.name }));
  return [...saved, ...added];
}

export function getFloorRacks(
  map: TWarehouseMap,
  draftRacks: TDraftRack[],
  draftZones: TDraftZone[],
): TFloorRack[] {
  const zoneRef = (ref: string) => draftZones.find((zone) => zone.ref === ref)?.id ?? ref;
  const saved = map.zones.flatMap((zone) =>
    zone.racks
      .filter((rack) => !draftRacks.some((item) => item.id === rack.id))
      .map((rack) => ({
        ref: rack.id,
        zoneRef: zone.id,
        code: rack.code,
        gridX: rack.gridX,
        gridY: rack.gridY,
        shelves: rack.shelves.length,
        isNew: false,
      })),
  );
  const added = draftRacks.map((rack) => ({
    ref: rack.ref,
    zoneRef: zoneRef(rack.zoneRef),
    code: rack.code,
    gridX: rack.gridX,
    gridY: rack.gridY,
    shelves: rack.shelves,
    isNew: true,
  }));
  return [...saved, ...added];
}

// "Zone A" gives "A"; another name gives its first letter.
function zoneLetter(name: string) {
  const words = name.trim().split(/\s+/);
  const last = words.at(-1) ?? "";
  const letter = last.length === 1 ? last : name.trim().charAt(0);
  return /[A-Za-z0-9]/.test(letter) ? letter.toUpperCase() : "R";
}

export function nextRackCode(zoneName: string, racks: TFloorRack[]) {
  const letter = zoneLetter(zoneName);
  const codes = new Set(racks.map((rack) => rack.code.toUpperCase()));
  let number = 1;
  while (codes.has(`${letter}-${pad(number)}`)) number += 1;
  return `${letter}-${pad(number)}`;
}

export function nextZoneName(zones: TFloorZone[]) {
  const names = new Set(zones.map((zone) => zone.name.toLowerCase()));
  for (let code = 65; code <= 90; code += 1) {
    const name = `Zone ${String.fromCharCode(code)}`;
    if (!names.has(name.toLowerCase())) return name;
  }
  return `Zone ${zones.length + 1}`;
}

// The server numbers the shelves after the ones the rack already has.
export function shelfCodes(rackCode: string, from: number, count: number) {
  return Array.from({ length: count }, (_, index) => `${rackCode}-${pad(from + index + 1)}`);
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}
