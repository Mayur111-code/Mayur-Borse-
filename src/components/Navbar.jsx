import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TbDownload } from "react-icons/tb";
import { HiOutlineMenu, HiX } from "react-icons/hi";
import { RESUME_PATH, socials } from "../data";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      const offset = id === "home" ? 0 : 84;
      const top = section.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "pt-3" : "pt-4"
      }`}
    >
      <nav
        className={`container-px mx-auto max-w-7xl transition-all duration-300 ${
          scrolled
            ? "rounded-2xl border border-ink/[0.06] bg-white/75 py-2.5 shadow-card backdrop-blur-xl"
            : "bg-transparent py-3.5"
        }`}
      >
        <div className="flex items-center justify-between safe-pad-x">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex shrink-0 items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
            aria-label="Go to home"
          >
            <motion.img
              whileHover={{ scale: 1.06, rotate: -2 }}
              whileTap={{ scale: 0.95 }}
              className="h-8 w-auto cursor-pointer object-contain sm:h-9"
              src="/assets/mylogo.png"
              alt="Mayur Borse logo"
            />
          </button>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-1 font-semibold text-sm">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className={`relative rounded-full px-4 py-2 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isActive ? "text-accent" : "text-ink/70 hover:text-ink"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-accent/10"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Desktop right actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={RESUME_PATH}
              download
              className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Resume <TbDownload size={15} />
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-ink/10 bg-white/70 text-xl backdrop-blur transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <HiX /> : <HiOutlineMenu />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 z-40 bg-ink/30 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="lg:hidden fixed right-0 top-0 z-50 flex h-[100dvh] w-[85%] max-w-xs flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-ink/5 safe-pad-x py-4">
              <img src="/assets/mylogo.png" alt="Mayur Borse logo" className="h-8 object-contain" />
              <button
                onClick={() => setIsOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink/10 text-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label="Close menu"
              >
                <HiX />
              </button>
            </div>

            <ul className="flex flex-1 flex-col gap-2 overflow-y-auto px-6 py-6">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i + 0.1 }}
                >
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className={`w-full rounded-xl px-4 py-3.5 text-left text-base font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      active === link.id ? "bg-accent/10 text-accent" : "text-ink hover:bg-ink/5"
                    }`}
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
            </ul>

            <div className="border-t border-ink/5 safe-pad-x py-5">
              <a
                href={RESUME_PATH}
                download
                className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Download Resume <TbDownload size={15} />
              </a>
              <div className="mt-5 flex items-center justify-center gap-3">
                {socials.map(({ Icon, link, label }, i) => (
                  <a
                    key={i}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 text-ink/70 transition-colors hover:border-accent hover:text-accent"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
