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
    inUse: shelves.filter((shelf) => shelf.state === "IN_USE").length,
    expiring: shelves.filter((shelf) => shelf.state === "EXPIRING").length,
    blocked: shelves.filter((shelf) => shelf.state === "BLOCKED").length,
  };
}

// The next free grid cell for a new rack: right of the last rack in the last row of its zone.
export function getNextRackCell(zone: TZone) {
  const gridY = Math.max(0, ...zone.racks.map((rack) => rack.gridY));
  const lastX = Math.max(
    -1,
    ...zone.racks.filter((rack) => rack.gridY === gridY).map((rack) => rack.gridX),
  );
  return { gridX: lastX + 1, gridY };
}
