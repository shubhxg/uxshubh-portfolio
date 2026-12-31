"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Glides the page between mouse wheel steps. Loaded after the page is ready, so
 * it never delays it. Touch scrolling and reduced motion stay native.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  // Started again on every page, so leftover glide never carries over.
  useEffect(() => {
    let stop: (() => void) | undefined;
    let left = false;

    import("lenis").then(({ default: Lenis }) => {
      if (left || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.09, stopInertiaOnNavigate: true });
      stop = () => lenis.destroy();
    });

    return () => {
      left = true;
      stop?.();
    };
  }, [pathname]);

  return null;
}
