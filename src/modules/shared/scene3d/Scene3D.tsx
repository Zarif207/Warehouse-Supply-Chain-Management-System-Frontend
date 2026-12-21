"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { TSceneName } from "./scenes";

type TScene3DProps = {
  name: TSceneName;
  // What the picture shows, for screen readers and as the fallback text.
  label: string;
  // Sets the height of the drawing area.
  className: string;
};

export function Scene3D(props: TScene3DProps) {
  const { name, label, className } = props;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    // three.js is loaded only when the area is close to the screen.
    const near = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        try {
          const { mountScene } = await import("./engine");
          if (!cancelled) dispose = mountScene(canvas, name);
        } catch {
          setFailed(true);
        }
      },
      { rootMargin: "400px" },
    );
    near.observe(canvas);
    return () => {
      cancelled = true;
      near.disconnect();
      dispose?.();
    };
  }, [name]);

  return (
    <div className={cn("relative w-full", className)}>
      {failed ? (
        <p className="flex h-full items-center justify-center px-6 text-center text-body-sm text-muted">
          {label}
        </p>
      ) : (
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={label}
          className="absolute inset-0 size-full"
        />
      )}
    </div>
  );
}
