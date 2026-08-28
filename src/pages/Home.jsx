import { useRef } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FiArrowRight, FiMail, FiDownload, FiChevronDown } from "react-icons/fi";
import { socials, RESUME_PATH } from "../data";
import Marquee from "../components/Marquee";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const heroMarquee = [
  "React.js", "Node.js", "Express.js", "MongoDB", "REST APIs",
  "Tailwind CSS", "JavaScript", "MERN Stack", "Cloud Deployment", "UI/UX Design",
];

export default function Home() {
  const glowRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!glowRef.current || !window.matchMedia("(pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    glowRef.current.style.background = `radial-gradient(600px circle at ${e.clientX - rect.left}px ${e.clientY - rect.top}px, rgba(99,102,241,0.08), transparent 60%)`;
  };

  const scrollToNext = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-24 sm:pt-28 lg:pt-36"
      onMouseMove={handleMouseMove}
    >
      {/* Mouse-following glow */}
      <div ref={glowRef} className="pointer-events-none absolute inset-0 -z-10" />

      {/* Background decor (confined & mobile-scaled) */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
        <div className="absolute -left-16 top-10 h-52 w-52 animate-blob rounded-full bg-accent/20 blur-3xl sm:-left-24 sm:h-72 sm:w-72" />
        <div className="absolute -right-16 top-40 h-60 w-60 animate-blob rounded-full bg-purple-300/30 blur-3xl [animation-delay:4s] sm:right-0 sm:h-80 sm:w-80" />
        <div className="absolute bottom-0 left-1/4 hidden h-56 w-56 animate-blob rounded-full bg-acc-alt/20 blur-3xl [animation-delay:8s] sm:block sm:left-1/3 sm:h-64 sm:w-64" />
      </div>

      <div className="section-shell grid min-w-0 items-center gap-10 pb-14 text-center lg:grid-cols-2 lg:gap-8 lg:pb-12 lg:text-left sm:gap-12">
        {/* Left - intro */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="relative min-w-0"
        >
          <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 text-xs font-semibold text-accent">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="whitespace-nowrap">Available for Work</span>
          </motion.div>

          <motion.h1 variants={fadeUp} className="heading-hero mx-auto max-w-xl lg:mx-0">
            <span className="block text-ink/80">Hello, I&apos;m</span>
            <span className="block text-gradient">
              <TypeAnimation
                sequence={[
                  "Mayur Borse",
                  2400,
                  "a Full-Stack Dev",
                  2400,
                  "a MERN Developer",
                  2400,
                ]}
                speed={40}
                repeat={Infinity}
                cursor={false}
              />
            </span>
            <span className="block text-ink/80">
              I build for the <span className="text-ink">web</span>.
            </span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-zinc-500 sm:text-base lg:mx-0 lg:text-lg">
            I specialize in building modern, clean, and efficient full-stack web
            experiences with the <span className="font-semibold text-ink">MERN stack</span> —
            crafting smooth UI, optimized backend logic, and seamless user journeys
            from idea to production.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a href="#projects" className="btn-primary group w-full overflow-hidden px-6 sm:w-auto">
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              View My Work
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="btn-ghost group w-full px-6 sm:w-auto">
              <FiMail className="transition-transform duration-300 group-hover:-translate-y-0.5" />
              Let&apos;s Work Together
            </a>
            <a
              href={RESUME_PATH}
              download
              className="btn-ghost w-full !px-6 sm:w-auto"
              aria-label="Download resume"
            >
              <FiDownload className="transition-transform duration-300 group-hover:-translate-y-0.5" />
              Resume
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div variants={fadeUp} className="mt-10 flex items-center justify-center gap-3 lg:justify-start">
            <span className="hidden text-xs font-medium uppercase tracking-widest text-zinc-400 sm:inline">Find me</span>
            <span className="hidden h-px w-8 bg-zinc-300 sm:block" />
            <div className="flex items-center gap-2">
              {socials.map(({ Icon, link, label }, i) => (
                <motion.a
                  key={i}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink/10 bg-white/70 text-ink/70 backdrop-blur transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right - hero visual */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.3 }}
          className="relative mx-auto w-full max-w-xs sm:max-w-md lg:max-w-none"
        >
          <div className="relative">
            {/* Glow behind visual */}
            <div className="absolute inset-0 -z-10 scale-90 rounded-full bg-gradient-to-tr from-accent/30 via-purple-300/40 to-acc-alt/30 blur-2xl" />

            {/* Floating decorative chips (desktop/tablet only to avoid mobile clutter) */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-4 top-8 z-10 hidden items-center gap-2 rounded-2xl border border-ink/5 bg-white/80 px-4 py-2.5 shadow-card backdrop-blur sm:inline-flex"
            >
              <span className="text-lg">⚛️</span>
              <span className="text-xs font-semibold">React &amp; MERN</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -right-4 bottom-16 z-10 hidden items-center gap-2 rounded-2xl border border-ink/5 bg-white/80 px-4 py-2.5 shadow-card backdrop-blur sm:inline-flex"
            >
              <span className="text-lg">🚀</span>
              <span className="text-xs font-semibold">Full-Stack</span>
            </motion.div>

            {/* Main illustration */}
            <motion.img
              src="/assets/hero-vector.svg"
              alt="Mayur — full-stack developer illustration"
              className="relative h-auto w-full max-w-full animate-float object-contain drop-shadow-2xl"
            />
          </div>
        </motion.div>
      </div>

      {/* Tech marquee strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="border-y border-ink/[0.06] py-3"
      >
        <Marquee items={heroMarquee} />
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="mx-auto mt-12 hidden flex-col items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-zinc-400 transition-colors hover:text-accent lg:flex"
        aria-label="Scroll to about section"
      >
        Scroll
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <FiChevronDown className="h-4 w-4" />
        </motion.span>
      </motion.button>
    </section>
  );
}
