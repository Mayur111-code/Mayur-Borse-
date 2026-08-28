import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const INTERACTIVE_SELECTOR =
  "a, button, input, textarea, [role='button'], .cursor-hover, label[for]";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [hidden, setHidden] = useState(true);

  // Dot follows exactly; ring trails with smooth spring.
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 300, damping: 30, mass: 0.5 });
  const ringY = useSpring(dotY, { stiffness: 300, damping: 30, mass: 0.5 });

  useEffect(() => {
    // Only enable on fine pointers (desktop/laptop).
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    const move = (e) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      setHidden(false);
    };
    const over = (e) => {
      if (e.target.closest && e.target.closest(INTERACTIVE_SELECTOR)) setActive(true);
      else setActive(false);
    };
    const leave = () => setHidden(true);
    const enter = () => setHidden(false);

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
    };
  }, [dotX, dotY]);

  if (!enabled) return null;

  return (
    <>
      {/* Trailing ring */}
      <motion.div
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        className="pointer-events-none fixed left-0 top-0 z-[95] hidden h-10 w-10 mix-blend-difference md:block"
      >
        <motion.div
          animate={{
            scale: active ? 2.1 : 1,
            opacity: hidden ? 0 : active ? 0.6 : 0.35,
          }}
          transition={{ duration: 0.25 }}
          className="h-full w-full rounded-full border-[1.5px] border-white bg-white/0"
        />
      </motion.div>

      {/* Cursor dot */}
      <motion.div
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
        className="pointer-events-none fixed left-0 top-0 z-[96] hidden mix-blend-difference md:block"
      >
        <motion.div
          animate={{
            opacity: hidden ? 0 : 1,
            scale: active ? 0.6 : 1,
          }}
          transition={{ duration: 0.2 }}
          className="h-2 w-2 rounded-full bg-white"
        />
      </motion.div>
    </>
  );
}
