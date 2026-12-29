import { useState } from "react";
import PropTypes from "prop-types";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "../utils/motion";
import { skillCategories } from "../data";

function SkillBadge({ name, icon: Icon, color }) {
  return (
    <motion.li
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className="group flex items-center gap-2.5 rounded-xl border border-ink/[0.08] bg-white px-3.5 py-2.5 shadow-[0_1px_2px_rgba(10,11,16,0.03)] transition-shadow duration-300 hover:border-accent/40 hover:shadow-card"
    >
      {Icon ? (
        <span
          className="grid size-7 shrink-0 place-items-center rounded-lg transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundColor: `${color}14` }}
          aria-hidden="true"
        >
          <Icon className="size-4" style={{ color }} />
        </span>
      ) : (
        <span
          className="size-2 shrink-0 rounded-full"
          style={{ backgroundColor: color }}
          aria-hidden="true"
        />
      )}
      <span className="whitespace-nowrap text-[0.82rem] font-semibold text-ink/80">{name}</span>
    </motion.li>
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
              className="rounded-3xl border border-ink/[0.07] bg-mist p-6 sm:p-8"
            >
              <p className="text-sm font-medium text-ink/50">{active.blurb}</p>
              <ul className="mt-5 flex flex-wrap gap-2.5 sm:gap-3">
                {active.skills.map((s) => (
                  <SkillBadge key={`${active.id}-${s.name}`} {...s} />
                ))}
              </ul>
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
};

SkillBadge.defaultProps = {
  icon: null,
};
