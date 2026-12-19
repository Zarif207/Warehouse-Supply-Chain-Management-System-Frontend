import type { TPutawayDraft, TPutawayTask } from "./putaway.types";
import { quarantineBin } from "./putaway.demo";

export function isExpired(task: TPutawayTask, today: string) {
  return task.expiry !== "" && task.expiry < today;
}

// Expired pieces can only go to quarantine. Everything else goes to a shelf.
export function getPlaces(task: TPutawayTask, today: string) {
  return isExpired(task, today) ? [quarantineBin] : task.shelves;
}

export function emptyDraft(task: TPutawayTask, today: string): TPutawayDraft {
  return { quantity: String(task.quantity), place: getPlaces(task, today)[0] ?? "" };
}

export function checkDraft(task: TPutawayTask, draft: TPutawayDraft) {
  const quantity = Number(draft.quantity);
  if (!Number.isInteger(quantity) || quantity < 1) return "Enter how many pieces you put away.";
  if (quantity > task.quantity) return `Only ${task.quantity} pieces are waiting.`;
  if (!draft.place) return "Choose a shelf.";
  return "";
}
