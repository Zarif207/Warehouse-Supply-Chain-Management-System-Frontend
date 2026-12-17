import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Keep in sync with the --text-* tokens in src/app/globals.css. Without this, tailwind-merge
// treats `text-display-md` as a color and drops it when a text color class follows.
const fontSizeTokens = [
  "display-xl",
  "display-lg",
  "display-md",
  "display-sm",
  "title-md",
  "title-sm",
  "body-md",
  "body-sm",
  "caption",
  "caption-sm",
  "micro",
  "micro-label",
  "badge",
];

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
