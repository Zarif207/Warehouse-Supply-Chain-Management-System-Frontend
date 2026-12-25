import { useSyncExternalStore } from "react";

// The same width as Tailwind's `md`, for the one case where a phone needs an extra step.
const WIDE = "(min-width: 48rem)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(WIDE);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function useIsWide() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(WIDE).matches,
    () => true,
  );
}
