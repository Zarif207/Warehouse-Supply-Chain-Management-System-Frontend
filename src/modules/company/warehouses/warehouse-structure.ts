import type { TShelf, TZone } from "./warehouses.types";

// A shelf that holds goods cannot be deleted (PRD, Warehouse map).
export function holdsGoods(shelf: TShelf) {
  return shelf.pieces > 0;
}

export function getShelves(zones: TZone[]) {
  return zones.flatMap((zone) => zone.racks.flatMap((rack) => rack.shelves));
}

export function countShelves(zones: TZone[]) {
  const shelves = getShelves(zones);
  return {
    total: shelves.length,
    inUse: shelves.filter((shelf) => shelf.state === "in-use").length,
    expiring: shelves.filter((shelf) => shelf.state === "expiring").length,
    blocked: shelves.filter((shelf) => shelf.state === "blocked").length,
  };
}

export function countRacks(zones: TZone[]) {
  return zones.reduce((sum, zone) => sum + zone.racks.length, 0);
}

export function countUsedShelves(zones: TZone[]) {
  return getShelves(zones).filter(holdsGoods).length;
}
