"use client";

import { useEffect, useRef } from "react";
import styles from "@/modules/public/auth/components/auth-split.module.css";

/*
 * The running warehouse scene from the sign-in reference design.
 *
 * It is not a GIF or video: the reference ships a self-contained Three.js
 * bundle (public/auth/stockflow-3d.js, copied unchanged from the design
 * export) that exposes window.SF3D.mount(canvas, scene). The "login" scene
 * is the animated warehouse (racks, forklift, conveyor, trucks) with a slow
 * camera sway. The bundle already handles pausing off-screen / when the tab
 * is hidden, device-pixel-ratio caps, a single static frame under
 * prefers-reduced-motion, and setting data-sf3d="off" on the canvas parent
 * when WebGL is unavailable (the CSS module then shows the reference
 * fallback image). We only load it once, mount on our canvas, and dispose
 * on unmount.
 */

type TSf3dHandle = {
  dispose: () => void;
};

type TSf3d = {
  mount: (canvas: HTMLCanvasElement, scene: string) => TSf3dHandle;
  version: number;
};

declare global {
  interface Window {
    SF3D?: TSf3d;
  }
}

const BUNDLE_SRC = "/auth/stockflow-3d.js";

let bundlePromise: Promise<TSf3d> | null = null;

function loadBundle(): Promise<TSf3d> {
  if (window.SF3D) {
    return Promise.resolve(window.SF3D);
  }
  if (!bundlePromise) {
    bundlePromise = new Promise<TSf3d>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = BUNDLE_SRC;
      script.async = true;
      script.onload = () => {
        if (window.SF3D) {
          resolve(window.SF3D);
        } else {
          reject(new Error("Warehouse animation bundle did not initialise."));
        }
      };
      script.onerror = () => reject(new Error("Warehouse animation bundle failed to load."));
      document.head.appendChild(script);
    });
    // Allow a later mount to retry if this load failed.
    bundlePromise.catch(() => {
      bundlePromise = null;
    });
  }
  return bundlePromise;
}

export function WarehouseAnimation() {
  const mountRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const mount = mountRef.current;
    if (!canvas || !mount) {
      return;
    }
    const canvasEl: HTMLCanvasElement = canvas;
    const mountEl: HTMLDivElement = mount;

    let handle: TSf3dHandle | null = null;
    let cancelled = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function start() {
      if (handle || reducedMotion.matches) {
        if (reducedMotion.matches) {
          mountEl.setAttribute("data-sf3d", "off");
        }
        return;
      }
      loadBundle()
        .then((sf3d) => {
          if (cancelled || handle || reducedMotion.matches) {
            return;
          }
          mountEl.removeAttribute("data-sf3d");
          handle = sf3d.mount(canvasEl, "login");
        })
        .catch(() => {
          // No bundle / no WebGL: show the reference fallback still.
          if (!cancelled) {
            mountEl.setAttribute("data-sf3d", "off");
          }
        });
    }

    function handleMotionChange() {
      if (reducedMotion.matches) {
        handle?.dispose();
        handle = null;
        mountEl.setAttribute("data-sf3d", "off");
      } else {
        start();
      }
    }

    start();
    reducedMotion.addEventListener("change", handleMotionChange);

    return () => {
      cancelled = true;
      reducedMotion.removeEventListener("change", handleMotionChange);
      handle?.dispose();
    };
  }, []);

  return (
    <div ref={mountRef} className={styles.animationMount} aria-hidden="true">
      <canvas ref={canvasRef} data-scene="login" aria-hidden="true" />
    </div>
  );
}
