import type { TZone } from "./warehouses.types";

export function getShelves(zones: TZone[]) {
  return zones.flatMap((zone) => zone.racks.flatMap((rack) => rack.shelves));
}
