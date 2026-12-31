import { useRef, useMemo, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import PropTypes from "prop-types";
import { Reveal } from "../utils/motion";
import { isFinePointer, prefersReducedMotion } from "../utils/gsap";
import { skillCategories } from "../data";

/* Float/tilt only for fine pointers with motion enabled (keeps mobile calm). */
const INTERACTIVE_3D =
  typeof window !== "undefined" && isFinePointer() && !prefersReducedMotion();

function SkillBadge({ name, icon: Icon, color, index = 0 }) {
  const ref = useRef(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 300, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-12, 12]), { stiffness: 300, damping: 20 });

  const onMove = (e) => {
    if (!INTERACTIVE_3D || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.li
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className="min-w-0"
      style={{ perspective: 700 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="group flex items-center gap-2.5 rounded-xl border border-ink/[0.08] bg-white px-3.5 py-2.5 shadow-[0_1px_2px_rgba(10,11,16,0.03)] transition-shadow duration-300 hover:border-accent/40 hover:shadow-card"
        animate={INTERACTIVE_3D ? { y: [0, -5, 0] } : undefined}
        transition={
          INTERACTIVE_3D
            ? { duration: 3.4 + (index % 5) * 0.45, repeat: Infinity, ease: "easeInOut", delay: index * 0.18 }
            : undefined
        }
      >
        {Icon ? (
          <span
            className="grid size-7 shrink-0 place-items-center rounded-lg transition-transform duration-300 group-hover:scale-110"
            style={{ backgroundColor: `${color}14`, transform: "translateZ(22px)" }}
            aria-hidden="true"
          >
            <Icon className="size-4" style={{ color }} />
          </span>
        ) : (
          <span
            className="size-2 shrink-0 rounded-full"
            style={{ backgroundColor: color, transform: "translateZ(22px)" }}
            aria-hidden="true"
          />
        )}
        <span
          className="whitespace-nowrap text-[0.82rem] font-semibold text-ink/80"
          style={{ transform: "translateZ(14px)" }}
        >
          {name}
        </span>
      </motion.div>
    </motion.li>
  );
}

/* Decorative animated connector lines — a quiet "network" behind the badges. */
function Connectors() {
  const paths = useMemo(
    () => [
      "M 4% 30% C 22% 8%, 46% 55%, 70% 26% S 94% 44%, 97% 30%",
      "M 2% 72% C 26% 92%, 52% 60%, 78% 82% S 92% 66%, 98% 74%",
    ],
    []
  );
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.55]"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke="#2E5BFF"
          strokeOpacity="0.16"
          strokeWidth="1.4"
          strokeDasharray="2 8"
          className="conn-line"
          style={{ animationDelay: `${i * 1.8}s` }}
        />
      ))}
    </svg>
  );
}

export default function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const active = skillCategories.find((c) => c.id === activeId);

  return (
    <section id="skills" className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32" aria-label="Skills and technologies">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]"
        aria-hidden="true"
      />
      <div className="section-shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal>
              <span className="section-eyebrow">Toolkit</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="heading-display mt-5 max-w-xl text-ink">
                The stack behind <span className="text-serif-accent">the products.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-sm text-sm leading-relaxed text-ink/50">
              Every technology here has shipped something real — chosen for the job, not for the résumé.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
            {skillCategories.map((cat) => {
              const isActive = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(cat.id)}
                  className={`relative rounded-full px-5 py-2.5 text-[0.84rem] font-semibold transition-colors duration-300 ${
                    isActive ? "text-white" : "border border-ink/10 bg-white text-ink/60 hover:border-accent/40 hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skill-tab"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{cat.title}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-8 min-h-[13rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative overflow-hidden rounded-3xl border border-ink/[0.07] bg-mist p-6 sm:p-8"
            >
              <Connectors />
              <div className="relative">
                <p className="text-sm font-medium text-ink/50">{active.blurb}</p>
                <ul className="mt-5 flex flex-wrap gap-2.5 sm:gap-3">
                  {active.skills.map((s, i) => (
                    <SkillBadge key={`${active.id}-${s.name}`} index={i} {...s} />
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

SkillBadge.propTypes = {
  name: PropTypes.string.isRequired,
  icon: PropTypes.func,
  color: PropTypes.string.isRequired,
  index: PropTypes.number,
};

SkillBadge.defaultProps = {
  icon: null,
  index: 0,
};
