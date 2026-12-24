import type { TShelf, TWarehouseMap } from "@/modules/company/warehouses/warehouses.types";
import type { TPutawayDraft, TPutawayTask } from "./putaway.types";

export function isExpired(task: TPutawayTask, today: string) {
  const expiry = task.batch?.expiryDate;
  return !!expiry && expiry < today;
}

// Shelves a task can go to. Expired pieces can only go to quarantine; everything else goes to an
// active shelf. Without the warehouse map (staff may not read it) only the suggestion is offered.
export function getPlaces(
  task: TPutawayTask,
  map: TWarehouseMap | undefined,
  today: string,
): { id: string; code: string }[] {
  const expired = isExpired(task, today);
  if (!map) {
    return expired || !task.suggestedShelf ? [] : [task.suggestedShelf];
  }
  const racked: TShelf[] = map.zones.flatMap((zone) => zone.racks.flatMap((rack) => rack.shelves));
  const wanted = expired
    ? map.specialLocations.filter((shelf) => shelf.type === "QUARANTINE")
    : racked.filter(
        (shelf) => shelf.type === "SHELF" && shelf.isActive && shelf.state !== "BLOCKED",
      );
  const places = wanted.map((shelf) => ({ id: shelf.id, code: shelf.code }));
  // The suggested shelf comes first.
  const suggestedId = task.suggestedShelf?.id;
  return places.sort((a, b) => Number(b.id === suggestedId) - Number(a.id === suggestedId));
}

export function emptyDraft(task: TPutawayTask): TPutawayDraft {
  return { quantity: String(task.onHand), shelfId: "" };
}

export function checkDraft(task: TPutawayTask, draft: TPutawayDraft) {
  const quantity = Number(draft.quantity);
  if (!Number.isInteger(quantity) || quantity < 1) return "Enter how many pieces you put away.";
  if (quantity > task.onHand) return `Only ${task.onHand} pieces are waiting.`;
  if (!draft.shelfId) return "Choose a shelf.";
  return "";
}
