"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash) return;

    const reset = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    };

    reset();
    const frame = window.requestAnimationFrame(reset);
    const timers = [0, 50, 100, 200, 400].map((ms) =>
      window.setTimeout(reset, ms),
    );

    return () => {
      window.cancelAnimationFrame(frame);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [pathname]);

  return null;
}
