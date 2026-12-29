import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { HiOutlineMenuAlt4, HiX } from "react-icons/hi";
import { IoArrowForward } from "react-icons/io5";
import PropTypes from "prop-types";
import { RESUME_PATH } from "../data";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "projects", label: "Work" },
  { id: "contact", label: "Contact" },
];

/* Official brand asset — used exactly as provided (never regenerated) */
function BrandMark({ compact = false }) {
  return (
    <span
      className={`inline-flex items-center rounded-xl bg-ink shadow-card transition-transform duration-300 group-hover:scale-[1.03] ${
        compact ? "px-2.5 py-1.5" : "px-3 py-2"
      }`}
    >
      <img
        src="/assets/mylogo.png"
        alt="MAYUR — official logo"
        width="783"
        height="159"
        loading="eager"
        decoding="async"
        className={`w-auto object-contain ${compact ? "h-[1.15rem]" : "h-[1.3rem] sm:h-6"}`}
      />
    </span>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  /* Active section via IntersectionObserver — same behavior as before */
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /* Lock body scroll while the mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = useCallback((id) => (e) => {
    e.preventDefault();
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl border-b border-ink/[0.06] shadow-[0_1px_20px_-8px_rgba(10,11,16,0.12)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav className="section-shell flex h-[4.25rem] items-center justify-between" aria-label="Primary">
          {/* Official logo — navigates home */}
          <a
            href="#home"
            onClick={go("home")}
            className="group flex items-center rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            aria-label="Mayur Borse — back to home"
          >
            <BrandMark />
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id} className="relative">
                  <a
                    href={`#${link.id}`}
                    onClick={go(link.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative z-10 block rounded-full px-4 py-2 text-[0.86rem] font-medium transition-colors duration-300 ${
                      isActive ? "text-white" : "text-ink/60 hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-ink"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={RESUME_PATH}
              download
              className="group inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-white px-5 py-2.5 text-[0.84rem] font-semibold text-ink transition-all duration-300 hover:border-accent hover:text-accent"
            >
              Résumé
              <IoArrowForward className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
            <a href="#contact" onClick={go("contact")} className="btn-primary !px-5 !py-2.5 !text-[0.84rem]">
              Let&apos;s Talk
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex size-11 items-center justify-center rounded-xl border border-ink/10 bg-white/70 text-ink backdrop-blur transition-colors hover:border-accent hover:text-accent lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
          >
            <HiOutlineMenuAlt4 className="size-5" />
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] lg:hidden"
            initial="hidden"
            animate="show"
            exit="hidden"
          >
            <motion.button
              type="button"
              aria-label="Close menu"
              className="absolute inset-0 w-full cursor-default bg-ink/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
              transition={{ duration: 0.3 }}
            />
            <motion.aside
              className="safe-pad-x absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-white shadow-pop"
              variants={{
                hidden: { x: "100%" },
                show: { x: 0 },
              }}
              transition={{ type: "spring", stiffness: 300, damping: 34 }}
            >
              <div className="flex items-center justify-between py-5">
                <a
                  href="#home"
                  onClick={go("home")}
                  className="group flex items-center rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  aria-label="Mayur Borse — back to home"
                >
                  <BrandMark compact />
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex size-11 items-center justify-center rounded-xl border border-ink/10 text-ink transition-colors hover:border-accent hover:text-accent"
                  aria-label="Close menu"
                >
                  <HiX className="size-5" />
                </button>
              </div>
              <ul className="mt-2 flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.4, ease: "easeOut" }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={go(link.id)}
                      className={`group flex items-center justify-between rounded-2xl px-5 py-4 font-grotesk text-2xl font-semibold transition-colors ${
                        active === link.id ? "bg-accent/10 text-accent" : "text-ink hover:bg-ink/5"
                      }`}
                    >
                      {link.label}
                      <span className="text-xs font-normal tracking-widest text-ink/30">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-3 pb-8">
                <a href={RESUME_PATH} download className="btn-dark w-full">
                  Download Résumé
                </a>
                <a href="#contact" onClick={go("contact")} className="btn-primary w-full">
                  Let&apos;s Talk
                  <IoArrowForward className="size-4" />
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

BrandMark.propTypes = {
  compact: PropTypes.bool,
};

BrandMark.defaultProps = {
  compact: false,
};
