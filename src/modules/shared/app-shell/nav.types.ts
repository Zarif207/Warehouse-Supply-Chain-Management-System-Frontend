import type { LucideIcon } from "lucide-react";

// What the shared menus need to know about a page. `segment` is the path after the menu's base.
export type TShellPage = {
  label: string;
  segment: string;
  icon: LucideIcon;
};

export type TShellArea = {
  key: string;
  label: string;
  pages: TShellPage[];
};

// One button of the bottom bar.
export type TShellTab = TShellPage & {
  // The pages during which it is highlighted.
  segments: string[];
};
