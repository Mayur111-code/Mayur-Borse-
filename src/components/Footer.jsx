import { FiArrowUp } from "react-icons/fi";
import { IDENTITY, SOCIALS, NAV_SECTIONS, RESUME_PATH } from "../data";

export default function Footer() {
  const year = new Date().getFullYear();

  const toTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const go = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-ink-950 text-white" aria-label="Footer">
      <div className="section-shell py-14 sm:py-16">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          {/* Brand — official logo asset */}
          <div className="max-w-sm">
            <a href="#home" onClick={go("home")} className="inline-flex rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" aria-label="Mayur Borse — back to top of site">
              <img
                src="/assets/mylogo.png"
                alt="MAYUR — official logo"
                width="783"
                height="159"
                loading="lazy"
                decoding="async"
                className="h-6 w-auto object-contain"
              />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-white/45">
              Full-Stack Developer & Founder of SSS Grow Tech — building scalable applications, intelligent products
              and meaningful digital experiences.
            </p>
            <div className="mt-6 flex gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target={s.url.startsWith("http") ? "_blank" : undefined}
                  rel={s.url.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white"
                >
                  {s.icon && <s.icon className="size-4" aria-hidden="true" />}
                </a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-white/35">Navigate</h3>
              <ul className="mt-4 space-y-2.5">
                {NAV_SECTIONS.map((l) => (
                  <li key={l.id}>
                    <a href={`#${l.id}`} onClick={go(l.id)} className="text-sm text-white/60 transition-colors hover:text-accent-light">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-white/35">More</h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a href={RESUME_PATH} download className="text-sm text-white/60 transition-colors hover:text-accent-light">
                    Résumé
                  </a>
                </li>
                <li>
                  <a href={`mailto:${IDENTITY.email}`} className="text-sm text-white/60 transition-colors hover:text-accent-light">
                    {IDENTITY.email}
                  </a>
                </li>
                <li>
                  <a href={IDENTITY.github} target="_blank" rel="noopener noreferrer" className="text-sm text-white/60 transition-colors hover:text-accent-light">
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-white/35">Status</h3>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-300">
                <span className="relative flex size-1.5" aria-hidden="true">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative size-1.5 rounded-full bg-emerald-400" />
                </span>
                Available for new projects
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-white/[0.06] pt-7 sm:flex-row">
          <p className="text-xs text-white/35">
            © {year} Mayur Borse. Designed & built with far too much coffee.
          </p>
          <a
            href="#home"
            onClick={toTop}
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-xs font-semibold text-white/60 transition-all duration-300 hover:border-accent hover:text-white"
          >
            Back to top
            <FiArrowUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
