import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Keep in sync with the --text-* tokens in src/app/globals.css. Without this, tailwind-merge
// reads `text-page-title` as a color and drops it when a text color class follows.
const fontSizeTokens = ["page-title", "section-title", "display", "headline"];

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: fontSizeTokens }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
