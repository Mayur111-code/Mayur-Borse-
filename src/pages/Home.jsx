import { motion } from "framer-motion";
import PropTypes from "prop-types";
import { useRef } from "react";
import { FiArrowDownRight, FiArrowUpRight, FiDownload } from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi2";
import Marquee from "../components/Marquee";
import Hero3D from "../components/Hero3D";
import Magnetic from "../utils/Magnetic";
import { useGsap, gsap } from "../utils/gsap";
import { IDENTITY, SOCIALS, RESUME_PATH } from "../data";
import { TextReveal } from "../utils/motion";

/* Hero entrance waits for the loader (~2.2s) to finish */
const EASE = [0.22, 1, 0.36, 1];
const BASE_DELAY = 2.25;

const MARQUEE_ITEMS = [
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "MongoDB",
  "PostgreSQL",
  "Express",
  "Tailwind CSS",
  "REST APIs",
  "AI Integration",
  "Vercel",
  "Firebase",
];

const STACK_CHIPS = ["React", "Next.js", "Node.js", "MongoDB"];

function SocialButton({ label, url, icon: Icon }) {
  return (
    <a
      href={url}
      target={url.startsWith("http") ? "_blank" : undefined}
      rel={url.startsWith("http") ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="group inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2.5 text-xs font-semibold text-ink/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-card"
    >
      {Icon && <Icon className="size-4" aria-hidden="true" />}
      <span>{label}</span>
      <FiArrowUpRight className="size-3 opacity-0 transition-all duration-300 group-hover:opacity-100" aria-hidden="true" />
    </a>
  );
}

export default function Home() {
  const rootRef = useRef(null);
  const copyRef = useRef(null);
  const portraitRef = useRef(null);

  /* Cinematic scroll parallax — copy lifts, portrait sinks slightly,
     chips drift at their own rate. Desktop + motion-safe only (see useGsap). */
  useGsap(() => {
    gsap.to(copyRef.current, {
      yPercent: -7,
      opacity: 0.35,
      ease: "none",
      scrollTrigger: {
        trigger: rootRef.current,
        start: "top top",
        end: "75% top",
        scrub: 0.6,
      },
    });
    gsap.to(portraitRef.current, {
      y: 60,
      ease: "none",
      scrollTrigger: {
        trigger: rootRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
      },
    });
    gsap.utils.toArray(".hero-chip").forEach((chip, i) => {
      gsap.to(chip, {
        y: i % 2 === 0 ? -46 : 52,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    });
  }, []);

  return (
    <section id="home" className="relative overflow-hidden bg-white pt-32 pb-10 sm:pt-36 lg:pt-40" aria-label="Introduction">
      {/* Background: faint grid, soft accent blobs, lazy 3D constellation */}
      <div className="pointer-events-none absolute inset-0 -z-20" aria-hidden="true">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,black,transparent)]" />
        <div className="absolute -top-24 right-[-8%] h-[26rem] w-[26rem] rounded-full bg-accent/[0.10] blur-[110px] animate-blob" />
        <div className="absolute bottom-[-12%] left-[-10%] h-[22rem] w-[22rem] rounded-full bg-accent/[0.07] blur-[120px] animate-blob [animation-delay:-6s]" />
      </div>
      <Hero3D />

      <div className="section-shell">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 xl:gap-16">
          {/* ------------------------------- Copy ------------------------------- */}
          <div ref={copyRef} className="min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: BASE_DELAY, ease: EASE }}
              className="inline-flex items-center gap-2.5 rounded-full border border-ink/[0.08] bg-white/70 py-1.5 pl-2 pr-4 shadow-card backdrop-blur"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-70" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-white" />
                </span>
                Open to work
              </span>
              <span className="text-xs font-medium text-ink/60">Full-Stack Developer & Founder</span>
            </motion.div>

            <h1 className="mt-7 heading-hero text-ink">
              <TextReveal text="Building Digital" delay={BASE_DELAY + 0.1} />
              <br className="hidden sm:block" />
              <TextReveal text="Products That Make" delay={BASE_DELAY + 0.22} className="block sm:inline" />{" "}
              <TextReveal text="a Difference." delay={BASE_DELAY + 0.34} wordClassName="text-serif-accent" />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: BASE_DELAY + 0.5, ease: EASE }}
              className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-ink/60 sm:text-lg"
            >
              I&apos;m <span className="font-semibold text-ink">Mayur Borse</span>, a Full-Stack Developer and Founder
              passionate about building scalable applications, intelligent products and meaningful digital experiences.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: BASE_DELAY + 0.62, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Magnetic>
                <a href="#projects" className="btn-primary group">
                  Explore My Work
                  <FiArrowDownRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#contact" className="btn-ghost group">
                  Let&apos;s Connect
                  <HiOutlineSparkles className="size-4 text-accent transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                </a>
              </Magnetic>
              <a
                href={RESUME_PATH}
                download
                className="group inline-flex items-center gap-2 px-1 py-2 text-sm font-semibold text-ink/60 transition-colors hover:text-accent"
              >
                <FiDownload className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
                <span className="underline decoration-ink/20 decoration-2 underline-offset-4 group-hover:decoration-accent">
                  Résumé
                </span>
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: BASE_DELAY + 0.75, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-2.5"
            >
              {SOCIALS.map((s) => (
                <SocialButton key={s.label} {...s} />
              ))}
            </motion.div>
          </div>

          {/* ----------------------------- Portrait ----------------------------- */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: BASE_DELAY + 0.35, ease: EASE }}
            className="relative mx-auto w-full max-w-[24rem] lg:max-w-[26rem]"
          >
            <div ref={portraitRef} className="relative">
            {/* Decorative frame */}
            <div className="absolute -inset-3 rounded-[2.2rem] border border-dashed border-accent/30" aria-hidden="true" />
            <div className="absolute -inset-3 translate-x-3 translate-y-3 rounded-[2.2rem] bg-accent/[0.06]" aria-hidden="true" />

            <figure className="relative overflow-hidden rounded-[2rem] border border-ink/[0.06] shadow-pop">
              <img
                src={IDENTITY.avatar}
                alt="Portrait of Mayur Borse"
                width="600"
                height="900"
                className="aspect-[3/4] w-full object-cover object-top"
                loading="eager"
                decoding="async"
              />
              <figcaption className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl bg-white/85 px-4 py-3 shadow-card backdrop-blur-md">
                <div className="min-w-0">
                  <p className="truncate font-grotesk text-sm font-bold text-ink">Mayur Borse</p>
                  <p className="truncate text-[0.7rem] font-medium text-ink/50">Founder, SSS Grow Tech · Pune, IN</p>
                </div>
                <span className="ml-2 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-wider text-emerald-600">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  Building
                </span>
              </figcaption>
            </figure>

            {/* Floating chips */}
            <motion.div
              className="hero-chip absolute -left-4 top-8 hidden sm:block sm:-left-8"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            >
              <div className="rounded-2xl border border-ink/[0.07] bg-white/90 px-4 py-3 shadow-card backdrop-blur">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink/40">Stack</p>
                <div className="mt-1.5 flex gap-1.5">
                  {STACK_CHIPS.map((c) => (
                    <span key={c} className="rounded-md bg-accent/10 px-1.5 py-0.5 text-[0.62rem] font-semibold text-accent">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              className="hero-chip absolute -right-3 top-[46%] hidden sm:block sm:-right-6"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              aria-hidden="true"
            >
              <div className="flex items-center gap-2.5 rounded-2xl border border-ink/[0.07] bg-white/90 px-4 py-3 shadow-card backdrop-blur">
                <span className="grid size-9 place-items-center rounded-xl bg-ink text-white">
                  <HiOutlineSparkles className="size-4" />
                </span>
                <div>
                  <p className="font-grotesk text-lg font-bold leading-none text-ink">8+</p>
                  <p className="text-[0.62rem] font-semibold uppercase tracking-wider text-ink/40">Products live</p>
                </div>
              </div>
            </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: BASE_DELAY + 1.1 }}
        className="pointer-events-none mt-10 hidden justify-center lg:flex"
        aria-hidden="true"
      >
        <div className="flex flex-col items-center gap-2 text-ink/35">
          <span className="text-[0.62rem] font-bold uppercase tracking-[0.28em]">Scroll</span>
          <span className="relative block h-9 w-px overflow-hidden bg-ink/15">
            <motion.span
              className="absolute inset-x-0 top-0 h-3 bg-accent"
              animate={{ y: [-12, 36] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </div>
      </motion.div>

      {/* Tech marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: BASE_DELAY + 0.9 }}
        className="mt-16 sm:mt-20"
        aria-hidden="true"
      >
        <Marquee items={MARQUEE_ITEMS} />
      </motion.div>
    </section>
  );
}

SocialButton.propTypes = {
  label: PropTypes.string.isRequired,
  url: PropTypes.string.isRequired,
  icon: PropTypes.func,
};

SocialButton.defaultProps = {
  icon: null,
};
