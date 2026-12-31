import { useRef } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Reveal, TextReveal } from "../utils/motion";
import { useGsap, gsap } from "../utils/gsap";
import { IDENTITY } from "../data";

/* Only verified, non-invented milestones — drawn from the existing
   portfolio content and the founder's public profile. */
const MILESTONES = [
  {
    step: "01",
    title: "Foundations",
    kicker: "Learning the craft",
    body: "Started with the web fundamentals — HTML, CSS, JavaScript — building small projects and falling for the feedback loop of shipping something people can actually use.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    step: "02",
    title: "Going full-stack",
    kicker: "Depth over breadth",
    body: "Moved up the stack into React, Next.js, Node.js, Express and real databases — and learned the parts tutorials skip: auth, deployment, edge cases and the discipline of maintaining what you ship.",
    tags: ["React", "Next.js", "Node.js", "MongoDB"],
  },
  {
    step: "03",
    title: "Founder — SSS Grow Tech",
    kicker: "The startup chapter",
    body: "Founded SSS Grow Tech, a software studio building web, mobile, AI and cloud products for clients. Being the founder means owning everything: scoping, building, shipping and standing behind the result.",
    tags: ["Entrepreneurship", "MERN", "Cloud", "Client work"],
  },
  {
    step: "04",
    title: "Shipping products",
    kicker: "From idea to production",
    body: "Launched and operate real products — Taprate for smart QR business profiles, CashCraft for AI-powered expense tracking, Live Pharma for pharma trading — each one live, each one solving a real problem.",
    tags: ["SaaS", "AI products", "Product thinking"],
  },
];

const HIGHLIGHTS = [
  { value: "8+", label: "Live products" },
  { value: "MERN", label: "Core stack" },
  { value: "AI", label: "First-class focus" },
];

export default function Experience() {
  const rootRef = useRef(null);
  const lineRef = useRef(null);

  /* The journey line literally draws itself as you scroll through the chapters. */
  useGsap(() => {
    if (!lineRef.current) return;
    gsap.fromTo(
      lineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        transformOrigin: "top",
        ease: "none",
        scrollTrigger: {
          trigger: lineRef.current,
          start: "top 72%",
          end: "bottom 55%",
          scrub: 0.6,
        },
      }
    );
  }, []);

  return (
    <section id="journey" ref={rootRef} className="relative overflow-hidden bg-mist py-24 sm:py-28 lg:py-32" aria-label="Experience and founder journey">
      <div className="section-shell">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Intro rail */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <span className="section-eyebrow">The journey</span>
            </Reveal>
            <TextReveal
              as="h2"
              text="From first deploy to founder."
              className="heading-display mt-5 text-ink"
              delay={0.1}
            />
            <Reveal delay={0.25}>
              <p className="mt-6 max-w-md leading-relaxed text-ink/60">
                A timeline without job titles for decoration — just the four chapters that actually changed what I
                could build, and why I build it.
              </p>
            </Reveal>
            <Reveal delay={0.35}>
              <dl className="mt-10 grid grid-cols-3 gap-4">
                {HIGHLIGHTS.map((h) => (
                  <div key={h.label} className="rounded-2xl border border-ink/[0.06] bg-white p-4 shadow-card">
                    <dt className="sr-only">{h.label}</dt>
                    <dd className="font-grotesk text-2xl font-bold text-ink">{h.value}</dd>
                    <dd className="mt-1 text-[0.66rem] font-bold uppercase tracking-[0.14em] text-ink/40">{h.label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.45}>
              <a
                href={`mailto:${IDENTITY.email}`}
                className="group mt-10 inline-flex items-center gap-2 text-sm font-semibold text-accent"
              >
                Talk shop with me
                <FiArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </Reveal>
          </div>

          {/* Timeline */}
          <ol className="relative space-y-10 border-l border-dashed border-ink/15 pl-8 sm:pl-10">
            {/* GSAP-drawn progress line riding over the dashed rail */}
            <span
              ref={lineRef}
              className="absolute -left-px top-0 h-full w-[2px] origin-top bg-gradient-to-b from-accent via-accent/60 to-accent/5"
              aria-hidden="true"
            />
            {MILESTONES.map((m, i) => (
              <Reveal key={m.step} delay={0.08 * i} as="li" className="relative">
                  {/* Node */}
                  <span
                    className="absolute -left-[2.65rem] top-1.5 grid size-[1.15rem] place-items-center sm:-left-[3.15rem]"
                    aria-hidden="true"
                  >
                    <span className="absolute inset-0 animate-ping rounded-full bg-accent/25 [animation-duration:2.6s]" />
                    <span className="absolute inset-0 rounded-full bg-accent/15" />
                    <span className="relative size-2 rounded-full bg-accent ring-4 ring-mist" />
                  </span>
                  <div className="rounded-3xl border border-ink/[0.06] bg-white p-7 shadow-card transition-shadow duration-500 hover:shadow-glow sm:p-8">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className="font-grotesk text-sm font-bold tracking-widest text-accent/60">{m.step}</span>
                      <span className="text-[0.66rem] font-bold uppercase tracking-[0.18em] text-ink/35">{m.kicker}</span>
                    </div>
                    <h3 className="mt-3 font-grotesk text-2xl font-bold tracking-tight text-ink">{m.title}</h3>
                    <p className="mt-3 max-w-xl leading-relaxed text-ink/60">{m.body}</p>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Related skills">
                      {m.tags.map((t) => (
                        <li
                          key={t}
                          className="rounded-full bg-accent/[0.07] px-3 py-1.5 text-xs font-semibold text-accent"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
