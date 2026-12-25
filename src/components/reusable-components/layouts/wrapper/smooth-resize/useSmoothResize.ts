import { useEffect, useRef } from "react";

const EASING = "cubic-bezier(0.4, 0, 0.2, 1)";

// Keeps the outer box at an explicit pixel height and moves it to the content's new height.
// It stays pinned on purpose: with `height: auto` the browser has no old value to grow from.
// From housekeeping-front's smooth-resize.
export function useSmoothResize(duration: number) {
  const shellRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const shell = shellRef.current;
    const content = contentRef.current;
    if (!shell || !content) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let height = content.offsetHeight;
    shell.style.height = `${height}px`;

    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const next = entry.borderBoxSize[0]?.blockSize ?? content.offsetHeight;
      if (Math.abs(next - height) < 1) return;
      height = next;
      // Clip only while moving, so dropdowns and focus rings are not cut at rest.
      shell.style.overflow = reducedMotion ? "" : "hidden";
      shell.style.transition = reducedMotion ? "" : `height ${duration}ms ${EASING}`;
      shell.style.height = `${next}px`;
    });

    const settle = (event: TransitionEvent) => {
      if (event.target !== shell || event.propertyName !== "height") return;
      shell.style.overflow = "";
      shell.style.transition = "";
    };

    observer.observe(content);
    shell.addEventListener("transitionend", settle);
    return () => {
      observer.disconnect();
      shell.removeEventListener("transitionend", settle);
    };
  }, [duration]);

  return { shellRef, contentRef };
}
