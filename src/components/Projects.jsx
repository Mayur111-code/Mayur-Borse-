import { useRef } from "react";
import PropTypes from "prop-types";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { Reveal } from "../utils/motion";
import { useGsap, gsap } from "../utils/gsap";
import { projects } from "../data";

/* Mouse spotlight overlay — CSS vars track the cursor inside the card. */
function Spotlight({ dark = true }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover/feat:opacity-100 group-hover/card:opacity-100"
      style={{
        background: `radial-gradient(430px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${
          dark ? "rgba(110, 141, 255, 0.16)" : "rgba(46, 91, 255, 0.10)"
        }, transparent 68%)`,
      }}
      aria-hidden="true"
    />
  );
}

/* Track cursor position as CSS custom props on the card container. */
function useSpotlight() {
  const ref = useRef(null);
  const onSpotMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };
  return { ref, onSpotMove };
}

/* ------------------------------ tilt card ------------------------------ */

function TiltCard({ children, className = "", max = 7 }) {
  const ref = useRef(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [max, -max]), { stiffness: 220, damping: 22 });
  const ry = useSpring(useTransform(mx, [0, 1], [-max, max]), { stiffness: 220, damping: 22 });

  const onMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        rotateX: rx,
        rotateY: ry,
        transformPerspective: 1200,
        transformStyle: "preserve-3d",
        perspective: "1200px",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* --------------------------- featured project --------------------------- */

function FeaturedProject({ project, index }) {
  const reversed = index % 2 === 1;
  const contain = project.fit === "contain";
  const ref = useRef(null);
  const mediaRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  const spot = useSpotlight();

  /* Cinematic entrance: the visual un-masks like a curtain, info column rises. */
  useGsap(() => {
    gsap.fromTo(
      mediaRef.current,
      { clipPath: "inset(14% 10% 14% 10% round 40px)", opacity: 0.35, scale: 0.97 },
      {
        clipPath: "inset(0% 0% 0% 0% round 24px)",
        opacity: 1,
        scale: 1,
        duration: 1.15,
        ease: "power3.out",
        clearProps: "clipPath,opacity,scale",
        scrollTrigger: { trigger: ref.current, start: "top 78%" },
      }
    );
    gsap.fromTo(
      ref.current.querySelectorAll(".feat-info > *"),
      { y: 34, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 72%" },
      }
    );
  }, [project.id]);

  return (
    <Reveal className="group/feat">
      <article
        ref={ref}
        className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
        aria-label={`${project.name} — ${project.tagline}`}
      >
        {/* Visual */}
        <TiltCard
          max={4}
          className={`relative min-w-0 lg:col-span-7 ${reversed ? "lg:order-2" : "lg:order-1"}`}
        >
          <div ref={mediaRef} className="relative aspect-[16/10]" style={{ transformStyle: "preserve-3d" }}>
            <a
              ref={spot.ref}
              onPointerMove={spot.onSpotMove}
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 block overflow-hidden rounded-3xl border border-white/10 bg-ink-800 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]"
              aria-label={`Visit ${project.name} live site`}
            >
              {contain ? (
                /* Logos / artwork with UI detail — centered, never cropped */
                <span className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(46,91,255,0.10),transparent_62%)] p-8 sm:p-12">
                  <motion.img
                    src={project.image}
                    alt={`${project.name} preview`}
                    loading="lazy"
                    decoding="async"
                    className="max-h-full max-w-full object-contain transition-transform duration-700 ease-out group-hover/feat:scale-[1.04]"
                  />
                </span>
              ) : (
                /* Full-bleed covers — consistent 16/10 crop, anchored to the top UI */
                <motion.img
                  src={project.image}
                  alt={`${project.name} preview`}
                  width="1280"
                  height="800"
                  loading="lazy"
                  decoding="async"
                  style={{ y: imgY }}
                  className="absolute inset-x-0 -top-[5%] h-[110%] w-full scale-[1.02] object-cover object-top transition-transform duration-700 ease-out group-hover/feat:scale-[1.05]"
                />
              )}
              <span className="pointer-events-none absolute inset-0 block bg-gradient-to-t from-ink-950/70 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover/feat:opacity-40" />
              <Spotlight />
            </a>
            {/* Floating 3D layer — these genuinely lift above the image on tilt */}
            <span
              className="pointer-events-none absolute left-5 top-5 z-20 rounded-full border border-white/15 bg-ink-950/60 px-3 py-1.5 text-[0.66rem] font-bold uppercase tracking-[0.16em] text-white/90 backdrop-blur"
              style={{ transform: "translateZ(46px)" }}
            >
              {project.category}
            </span>
            <span className="pointer-events-none absolute bottom-5 right-5 z-20" style={{ transform: "translateZ(60px)" }} aria-hidden="true">
              <span className="grid size-12 scale-75 place-items-center rounded-full bg-accent text-white opacity-0 shadow-lift transition-all duration-500 group-hover/feat:scale-100 group-hover/feat:opacity-100">
                <FiArrowUpRight className="size-5" />
              </span>
            </span>
          </div>
        </TiltCard>

        {/* Copy */}
        <div className={`feat-info min-w-0 lg:col-span-5 ${reversed ? "lg:order-1" : "lg:order-2"}`}>
          <p className="font-grotesk text-sm font-bold tracking-widest text-accent-light">
            {String(index + 1).padStart(2, "0")} — {project.tagline}
          </p>
          <h3 className="mt-3 font-grotesk text-3xl font-bold tracking-tight text-white sm:text-4xl">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-300 hover:text-accent-light"
            >
              {project.name}
            </a>
          </h3>
          <p className="mt-4 max-w-lg leading-relaxed text-white/55">{project.description}</p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white/70 transition-colors duration-300 hover:border-accent/50 hover:text-white"
              >
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
            >
              Live Demo
              <FiArrowUpRight className="size-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true" />
            </a>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80 transition-all duration-300 hover:border-white/40 hover:text-white"
              >
                <FiGithub className="size-4" aria-hidden="true" />
                Code
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/* ------------------------------ small card ------------------------------ */

function SmallProject({ project, index }) {
  const contain = project.fit === "contain";
  const spot = useSpotlight();
  const mediaRef = useRef(null);

  useGsap(() => {
    gsap.fromTo(
      mediaRef.current,
      { clipPath: "inset(12% 8% 12% 8% round 28px)", opacity: 0.4 },
      {
        clipPath: "inset(0% 0% 0% 0% round 0px)",
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: mediaRef.current, start: "top 88%" },
      }
    );
  }, [project.id]);

  return (
    <Reveal delay={0.06 * (index % 3)}>
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className="group/card flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-colors duration-500 hover:border-accent/40 hover:bg-white/[0.05]"
      >
        <a
          ref={spot.ref}
          onPointerMove={spot.onSpotMove}
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="relative block aspect-[16/10] overflow-hidden bg-ink-800"
          aria-label={`Visit ${project.name} live site`}
        >
          <span ref={mediaRef} className="absolute inset-0 block">
          {contain ? (
            <span className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(46,91,255,0.10),transparent_62%)] p-7">
              <img
                src={project.image}
                alt={`${project.name} preview`}
                loading="lazy"
                decoding="async"
                className="max-h-full max-w-full object-contain transition-transform duration-700 ease-out group-hover/card:scale-[1.04]"
              />
            </span>
          ) : (
            <img
              src={project.image}
              alt={`${project.name} preview`}
              width="800"
              height="500"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover/card:scale-105"
            />
          )}
          </span>
          <Spotlight />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-ink-950/60 px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-white/90 backdrop-blur">
            {project.category}
          </span>
        </a>
        <div className="flex grow flex-col p-6">
          <h3 className="font-grotesk text-xl font-bold tracking-tight text-white">
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent-light">
              {project.name}
            </a>
          </h3>
          <p className="mt-1.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-accent-light/80">
            {project.tagline}
          </p>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/50">{project.description}</p>
          <div className="mt-auto flex items-center justify-between gap-3 pt-5">
            <ul className="flex min-w-0 flex-wrap gap-1.5" aria-label="Technologies used">
              {project.tech.slice(0, 3).map((t) => (
                <li key={t} className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[0.68rem] font-medium text-white/60">
                  {t}
                </li>
              ))}
            </ul>
            <span className="flex shrink-0 items-center gap-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} source code`}
                  className="grid size-9 place-items-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-white/40 hover:text-white"
                >
                  <FiGithub className="size-4" />
                </a>
              )}
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.name} live`}
                className="grid size-9 place-items-center rounded-full bg-accent text-white transition-transform duration-300 hover:scale-110"
              >
                <FiArrowUpRight className="size-4" />
              </a>
            </span>
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

/* -------------------------------- section -------------------------------- */

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative overflow-hidden bg-ink py-24 sm:py-28 lg:py-32" aria-label="Featured projects">
      {/* Section decor */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-grid-dark opacity-40 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_20%,black,transparent)]" />
        <div className="absolute -top-32 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-accent/[0.14] blur-[130px]" />
      </div>

      <div className="section-shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal>
              <span className="section-eyebrow-dark">Selected work</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="heading-display mt-5 max-w-2xl text-white">
                Products that went <span className="text-serif-accent">live.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-sm text-sm leading-relaxed text-white/50">
              A selection of platforms I&apos;ve designed, built and shipped — from SaaS products to AI tools. Every link
              below is live.
            </p>
          </Reveal>
        </div>

        {/* Featured — large alternating rows */}
        <div className="mt-16 space-y-20 sm:mt-20 lg:space-y-28">
          {featured.map((p, i) => (
            <FeaturedProject key={p.id} project={p} index={i} />
          ))}
        </div>

        {/* Rest — asymmetric card grid */}
        <div className="mt-24 sm:mt-28">
          <Reveal>
            <div className="mb-10 flex items-center gap-5">
              <span className="font-grotesk text-sm font-bold uppercase tracking-[0.2em] text-white/40">
                More builds
              </span>
              <span className="h-px grow bg-gradient-to-r from-white/20 to-transparent" aria-hidden="true" />
            </div>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <SmallProject key={p.id} project={p} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const projectShape = PropTypes.shape({
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  accent: PropTypes.string.isRequired,
  tech: PropTypes.arrayOf(PropTypes.string).isRequired,
  live: PropTypes.string.isRequired,
  github: PropTypes.string,
  featured: PropTypes.bool.isRequired,
  fit: PropTypes.oneOf(["cover", "contain"]),
});

TiltCard.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  max: PropTypes.number,
};

TiltCard.defaultProps = {
  className: "",
  max: 7,
};

FeaturedProject.propTypes = {
  project: projectShape.isRequired,
  index: PropTypes.number.isRequired,
};

SmallProject.propTypes = {
  project: projectShape.isRequired,
  index: PropTypes.number.isRequired,
};

Spotlight.propTypes = {
  dark: PropTypes.bool,
};

Spotlight.defaultProps = {
  dark: true,
};
