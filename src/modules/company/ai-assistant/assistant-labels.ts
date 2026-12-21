const presetLabels: Record<string, string> = {
  SHORTAGES: "What will run out soon?",
  OVERDUE_DUES: "Which shops owe us money?",
  EXPIRING_STOCK: "What will expire soon?",
  LATE_DELIVERIES: "Which deliveries are late?",
};

// A preset the app does not know yet still shows up, with its key made readable.
export function getPresetLabel(preset: string) {
  if (presetLabels[preset]) return presetLabels[preset];
  const words = preset.toLowerCase().replace(/_/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

// Where to check the numbers behind an answer.
export const presetLinks: Record<string, { label: string; segment: string }> = {
  SHORTAGES: { label: "Check the reorder planner", segment: "purchase-orders" },
  OVERDUE_DUES: { label: "Check the dues", segment: "customers" },
  EXPIRING_STOCK: { label: "Check the batch list", segment: "inventory" },
};
