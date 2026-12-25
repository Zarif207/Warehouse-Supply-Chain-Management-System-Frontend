"use client";

import { useEffect, useState } from "react";

// Seconds left before the next "send again". `restart` starts the wait anew.
export function useCountdown(seconds: number, startsRunning = true) {
  const [left, setLeft] = useState(startsRunning ? seconds : 0);

  useEffect(() => {
    if (left <= 0) return;
    const timer = window.setTimeout(() => setLeft((current) => current - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [left]);

  return { left, restart: () => setLeft(seconds) };
}
