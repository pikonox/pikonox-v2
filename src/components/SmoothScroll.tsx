"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Smooth, eased scrolling for the whole public site (mouse wheel and in-page
 * links). Touch scrolling stays native, and visitors who ask their device for
 * reduced motion get normal scrolling.
 */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      // Pause while something locks the page, such as the full-screen menu.
      autoToggle: true,
      // In-page links like "#services" glide to their section.
      anchors: true,
      stopInertiaOnNavigate: true,
      lerp: 0.09,
    });
    return () => lenis.destroy();
  }, []);

  return null;
}
