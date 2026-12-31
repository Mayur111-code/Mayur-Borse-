import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* Single GSAP registration point for the whole app. */
if (typeof window !== "undefined" && !gsap.core.globals().ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isFinePointer = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: fine)").matches;

export const isDesktopViewport = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(min-width: 1024px)").matches;

/* Whether cinematic (GSAP) motion should run at all. */
export const motionAllowed = () => isFinePointer() && !prefersReducedMotion();

/**
 * Scoped ScrollTrigger animations with automatic cleanup.
 * `build` receives (gsap, ScrollTrigger) and registers animations;
 * when motion is not allowed (reduced-motion / coarse pointer) it is skipped.
 */
export function useGsap(build, deps = []) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!motionAllowed()) return undefined;
    const ctx = gsap.context(() => build(gsap, ScrollTrigger));
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export { gsap, ScrollTrigger };
