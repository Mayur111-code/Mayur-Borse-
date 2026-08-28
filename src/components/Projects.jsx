import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FiExternalLink, FiFolder, FiArrowUpRight } from "react-icons/fi";
import PropTypes from "prop-types";
import { projects } from "../data";

function TiltCard({ children, className }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), {
    stiffness: 200,
    damping: 20,
  });

  const handleMove = (e) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: 1000 }}>
      <motion.article
        ref={ref}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        whileHover={{ y: -6 }}
        className={className}
      >
        {children}
      </motion.article>
    </div>
  );
}

TiltCard.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden bg-ink py-20 text-white lg:py-28">
      {/* Curved transition from the light section above */}
      <div className="pointer-events-none absolute inset-x-0 -top-px overflow-hidden leading-[0]">
        <svg viewBox="0 0 1440 60" className="h-10 w-full sm:h-14" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,0 L0,20 C360,60 1080,60 1440,20 L1440,0 Z" fill="#ffffff" />
        </svg>
      </div>

      {/* Background decor */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-20 h-80 w-80 animate-blob rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 animate-blob rounded-full bg-purple-500/15 blur-3xl [animation-delay:5s]" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:22px_22px]" />
      </div>

      <div className="section-shell relative">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-acc-alt">
            Portfolio
          </span>
          <h2 className="heading-2xl mt-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="mt-4 text-base text-white/55">
            A selection of real-world, full-stack platforms I&apos;ve designed and built.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.12 }}
            >
              <TiltCard className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-sm transition-all duration-300 hover:border-accent/50 hover:bg-white/[0.07] hover:shadow-glow">
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden" style={{ transform: "translateZ(0)" }}>
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-70" />

                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                    <FiFolder className="h-3.5 w-3.5" />
                    {String(project.id).padStart(2, "0")}
                  </span>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} live`}
                    className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white text-ink opacity-0 shadow-lg transition-all duration-300 hover:bg-accent hover:text-white group-hover:translate-y-0 group-hover:opacity-100 sm:h-11 sm:w-11"
                  >
                    <FiExternalLink className="h-4 w-4" />
                  </a>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6" style={{ transform: "translateZ(24px)" }}>
                  <h3 className="font-grotesk text-xl font-bold transition-colors duration-300 group-hover:text-acc-alt lg:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-white/55">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="cursor-default rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70 transition-all duration-300 hover:border-acc-alt/50 hover:bg-acc-alt/10 hover:text-acc-alt"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center border-t border-white/10 pt-5">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-acc-alt"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 transition-all duration-300 group-hover/link:border-acc-alt/50 group-hover/link:bg-acc-alt/10">
                        <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </span>
                      View Live Project
                    </a>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
