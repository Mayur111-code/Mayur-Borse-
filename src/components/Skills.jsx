import { motion } from "framer-motion";
import { FiZap } from "react-icons/fi";
import { skillCategories } from "../data";

const exploring = [
  "Cloud Deployment",
  "API Integrations",
  "Advanced JavaScript Patterns",
  "Performance Optimization",
];

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-16 sm:py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 animate-blob rounded-full bg-purple-300/20 blur-3xl" />
      </div>

      <div className="section-shell">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="section-eyebrow">Tech Stack</span>
          <h2 className="heading-2xl mt-4">
            My <span className="text-gradient">Skills</span> &amp; Tools
          </h2>
          <p className="mt-4 text-base text-zinc-500">
            The technologies I use to design, build, and ship reliable products end to end.
          </p>
        </motion.div>

        {/* Categories */}
        <div className="mt-14 space-y-14">
          {skillCategories.map((cat, ci) => {
            const CatIcon = cat.icon;
            return (
              <div key={ci}>
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="mb-6 flex items-center gap-3"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <CatIcon className="h-4 w-4" />
                  </span>
                  <h3 className="font-grotesk text-xl font-bold tracking-tight lg:text-2xl">
                    {cat.title}
                  </h3>
                  <span className="h-px flex-1 bg-ink/10" />
                </motion.div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                  {cat.skills.map((skill, si) => {
                    const Icon = skill.Icon;
                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, y: 22, scale: 0.96 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.45, delay: si * 0.06 }}
                        whileHover={{ y: -6 }}
                        className="group relative flex flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-ink/[0.07] bg-white/70 p-6 backdrop-blur transition-all duration-300 hover:border-transparent hover:shadow-glow"
                      >
                        {/* Hover glow in brand color */}
                        <span
                          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          style={{
                            background: `radial-gradient(circle at 50% 0%, ${skill.color}18, transparent 70%)`,
                          }}
                        />
                        <motion.span
                          animate={{ y: [0, -3, 0] }}
                          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: si * 0.2 }}
                          className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-ink/[0.03] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110"
                          style={{ color: skill.color }}
                        >
                          <Icon className="h-7 w-7" />
                        </motion.span>
                        <span className="relative text-sm font-semibold text-ink/80 transition-colors group-hover:text-ink">
                          {skill.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Exploring strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="mt-14 flex flex-col items-center gap-4 rounded-2xl border border-ink/[0.07] bg-gradient-to-r from-accent/[0.06] via-white/60 to-acc-alt/[0.06] px-6 py-6 backdrop-blur sm:flex-row sm:justify-between"
        >
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
            <FiZap className="h-4 w-4 text-accent" />
            Currently exploring
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {exploring.map((item, i) => (
              <motion.span
                key={item}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 * i, duration: 0.4 }}
                className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-ink/70"
              >
                {item}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
