"use client";

import type { ReactNode } from "react";
import { useSmoothResize } from "./useSmoothResize";

type TSmoothResizeWrapperProps = {
  children: ReactNode;
  duration?: number;
  className?: string;
};

// Grows and shrinks gradually when its content changes height, instead of snapping. Use it around
// any area that can change: skeleton to list, a validation message, an opening list of options.
export function SmoothResizeWrapper(props: TSmoothResizeWrapperProps) {
  const { children, duration = 260, className } = props;
  const { shellRef, contentRef } = useSmoothResize(duration);

  return (
    <div ref={shellRef} className={className}>
      {/* flow-root keeps the children's margins inside the measured height. */}
      <div ref={contentRef} className="flow-root">
        {children}
      </div>
    </div>
  );
}
