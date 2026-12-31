import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import PropTypes from "prop-types";

/* Magnetic hover wrapper — element gently follows the cursor and
   springs back on leave. Desktop-only effect (skips coarse pointers),
   respects prefers-reduced-motion via MotionConfig. */
export default function Magnetic({ children, strength = 0.28, className = "", maxShift = 14 }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const enabled =
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onMove = (e) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-maxShift, Math.min(maxShift, dx * strength)));
    y.set(Math.max(-maxShift, Math.min(maxShift, dy * strength)));
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

Magnetic.propTypes = {
  children: PropTypes.node.isRequired,
  strength: PropTypes.number,
  className: PropTypes.string,
  maxShift: PropTypes.number,
};

Magnetic.defaultProps = {
  strength: 0.28,
  className: "",
  maxShift: 14,
};
