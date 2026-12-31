import { useEffect, useRef, useState } from "react";
import { isDesktopViewport, isFinePointer, prefersReducedMotion } from "../utils/gsap";

/* Lightweight static fallback shown on mobile / reduced-motion / before load.
   A hand-drawn constellation — cheap, pretty, zero WebGL. */
function StaticFallback() {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <div className="absolute right-[-6%] top-[8%] h-[24rem] w-[24rem] rounded-full bg-accent/[0.13] blur-[110px]" />
      <div className="absolute right-[22%] bottom-[4%] h-[16rem] w-[16rem] rounded-full bg-accent/[0.08] blur-[100px]" />
      <svg
        className="absolute right-[2%] top-1/2 hidden h-[26rem] w-[30rem] -translate-y-1/2 opacity-50 lg:block"
        viewBox="0 0 300 260"
        fill="none"
      >
        <g stroke="#6E8DFF" strokeOpacity="0.28" strokeDasharray="3 6">
          <path d="M60 130 L130 70 L210 95 L255 45" />
          <path d="M60 130 L140 175 L210 95" />
          <path d="M140 175 L235 205" />
          <path d="M130 70 L90 25" />
        </g>
        <g fill="#6E8DFF">
          <circle cx="60" cy="130" r="3.2" />
          <circle cx="130" cy="70" r="2.6" />
          <circle cx="210" cy="95" r="3.6" fill="#2E5BFF" />
          <circle cx="255" cy="45" r="2.4" />
          <circle cx="140" cy="175" r="3" />
          <circle cx="235" cy="205" r="2.4" />
          <circle cx="90" cy="25" r="2.2" />
        </g>
        <g fill="none" stroke="#6E8DFF" strokeOpacity="0.5">
          <circle cx="210" cy="95" r="26" strokeDasharray="4 8" />
          <circle cx="210" cy="95" r="40" strokeOpacity="0.22" />
        </g>
      </svg>
    </div>
  );
}

export default function Hero3D() {
  const hostRef = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [Scene, setScene] = useState(null);
  const [paused, setPaused] = useState(false);

  /* Load the WebGL scene only for desktop, fine-pointer, motion-safe visitors.
     Kept out of the initial bundle entirely via dynamic import. */
  useEffect(() => {
    const allowed =
      isDesktopViewport() && isFinePointer() && !prefersReducedMotion();
    if (!allowed) return undefined;

    let cancelled = false;
    import("./three/HeroScene")
      .then((mod) => {
        if (!cancelled) setScene(() => mod.default);
      })
      .catch(() => {
        /* static fallback stays */
      });

    // Pause rendering whenever the hero is off-screen (battery + CPU).
    const host = hostRef.current;
    const io = new IntersectionObserver(
      ([entry]) => setPaused(!entry.isIntersecting),
      { threshold: 0.02 }
    );
    if (host) io.observe(host);

    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, []);

  /* Window-level pointer tracking (canvas itself is pointer-events: none). */
  useEffect(() => {
    if (!Scene) return undefined;
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [Scene]);

  return (
    <div ref={hostRef} className="absolute inset-0 -z-10" aria-hidden="true">
      <StaticFallback />
      {Scene && (
        <div className="absolute inset-0">
          <Scene pointer={pointer} paused={paused} />
        </div>
      )}
    </div>
  );
}
