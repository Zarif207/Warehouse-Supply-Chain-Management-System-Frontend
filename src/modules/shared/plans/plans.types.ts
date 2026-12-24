import type { TPlan } from "@/modules/company/settings/settings.types";

// A plan from `GET /plans` with the marketing text the pricing pages add to it.
export type TPublicPlan = TPlan & {
  blurb: string;
  highlights: string[];
  // The plan most teams pick; the card gets a badge and a strong border.
  popular: boolean;
};
