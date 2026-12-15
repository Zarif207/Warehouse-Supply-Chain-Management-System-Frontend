"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function ScrollToTopOnNavigate() {
  const pathname = usePathname();
  const isHistoryTraversal = useRef(false);
  const previousPathname = useRef(pathname);

  useEffect(() => {
    const markTraversal = () => {
      isHistoryTraversal.current = true;
    };
    window.addEventListener("popstate", markTraversal);
    return () => window.removeEventListener("popstate", markTraversal);
  }, []);

  useLayoutEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;

    if (isHistoryTraversal.current) {
      isHistoryTraversal.current = false;
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
