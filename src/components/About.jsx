import { Reveal, TextReveal } from "../utils/motion";
import { FiArrowUpRight } from "react-icons/fi";
import { IDENTITY } from "../data";

const CHAPTERS = [
  {
    no: "01",
    title: "The journey",
    body: "What began as curiosity about how the web works turned into a craft. I taught myself the fundamentals — HTML, CSS, JavaScript — then kept climbing the stack until I could take an idea from a blank editor to a deployed product.",
  },
  {
    no: "02",
    title: "Full-stack engineering",
    body: "Today I work across the whole surface of a product: React and Next.js interfaces, Node.js and Express services, MongoDB and SQL data layers, and the auth, payments and deployment plumbing that hold it together.",
  },
  {
    no: "03",
    title: "The startup chapter",
    body: "As Founder of SSS Grow Tech, I build digital products for real clients — web, mobile, AI and cloud. Running a studio taught me that shipping is only half the job; the other half is listening, scoping and taking responsibility for outcomes.",
  },
  {
    no: "04",
    title: "SaaS & AI",
    body: "I'm drawn to products that work quietly in the background: Taprate turns a QR stand into a business profile, CashCraft reads spending with AI, Live Pharma moves molecules with their paperwork. Real problems, shipped solutions.",
  },
];

const FACTS = [
  { label: "Based in", value: "Pune, India" },
  { label: "Focus", value: "SaaS · AI · Web" },
  { label: "Currently", value: "Founder @ SSS Grow Tech" },
];

export default function About() {
  return (
    <section id="about" className="relative bg-mist py-24 sm:py-28 lg:py-32" aria-label="About Mayur Borse">
      <div className="section-shell">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Sticky intro rail */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <span className="section-eyebrow">About me</span>
            </Reveal>
            <TextReveal
              as="h2"
              text="Engineer first, founder by necessity."
              className="heading-display mt-5 text-ink"
              delay={0.1}
            />
            <Reveal delay={0.25}>
              <p className="mt-6 max-w-md leading-relaxed text-ink/60">
                I like the part where something that didn&apos;t exist yesterday starts working today — and then keeps
                working for real people. That&apos;s what pulled me from writing my first lines of code to founding a
                company that ships products end-to-end.
              </p>
            </Reveal>

            <Reveal delay={0.35}>
              <dl className="mt-9 space-y-4 border-l-2 border-accent/20 pl-5">
                {FACTS.map((f) => (
                  <div key={f.label} className="flex flex-wrap items-baseline gap-x-3">
                    <dt className="w-24 shrink-0 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-ink/40">
                      {f.label}
                    </dt>
                    <dd className="text-sm font-semibold text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.45}>
              <a
                href={IDENTITY.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-9 inline-flex items-center gap-2 text-sm font-semibold text-accent"
              >
                Connect on LinkedIn
                <FiArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            </Reveal>
          </div>

          {/* Editorial chapters */}
          <div className="min-w-0">
            <ol className="space-y-12 sm:space-y-14">
              {CHAPTERS.map((c, i) => (
                <Reveal key={c.no} delay={0.08 * i} as="li" className="relative grid grid-cols-[auto_1fr] gap-5 sm:gap-8">
                  <div className="pt-1">
                    <span className="font-grotesk text-sm font-bold tracking-widest text-accent/70">{c.no}</span>
                    <div className="mt-3 w-px bg-gradient-to-b from-accent/40 to-transparent" style={{ height: "calc(100% + 3rem)" }} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 pb-2">
                    <h3 className="font-grotesk text-xl font-bold tracking-tight text-ink sm:text-2xl">{c.title}</h3>
                    <p className="mt-3 max-w-xl leading-relaxed text-ink/60">{c.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={0.15}>
              <figure className="mt-14 rounded-3xl border border-ink/[0.06] bg-ink p-8 text-white shadow-pop sm:p-10">
                <blockquote className="font-serif text-2xl italic leading-snug sm:text-[1.7rem]">
                  &ldquo;Good products aren&apos;t built in a pitch deck. They&apos;re built line by line, deploy by deploy —
                  usually at 2 a.m.&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 text-sm text-white/60">
                  <span className="grid size-9 place-items-center rounded-full bg-accent font-grotesk text-xs font-bold">MB</span>
                  Mayur Borse — Founder, SSS Grow Tech
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
