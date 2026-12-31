import { useState } from "react";
import PropTypes from "prop-types";
import emailjs from "emailjs-com";
import { FiSend, FiLoader, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, TextReveal } from "../utils/motion";
import Magnetic from "../utils/Magnetic";
import { EMAIL, IDENTITY } from "../data";

/* EmailJS configuration — unchanged (do not modify) */
const SERVICE_ID = "service_0tr9xph";
const TEMPLATE_ID = "template_lwg49vq";
const PUBLIC_KEY = "NH63AjAgr9XeSosyj";

function Toast({ type, message, onClose }) {
  const Icon = type === "success" ? FiCheckCircle : FiAlertCircle;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.96 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="fixed bottom-6 left-1/2 z-[80] flex -translate-x-1/2 items-center gap-3 rounded-2xl border border-ink/10 bg-white px-5 py-4 shadow-pop"
      role="status"
      aria-live="polite"
    >
      <Icon className={`size-5 shrink-0 ${type === "success" ? "text-emerald-500" : "text-red-500"}`} aria-hidden="true" />
      <p className="text-sm font-semibold text-ink">{message}</p>
      <button
        type="button"
        onClick={onClose}
        className="ml-2 text-xs font-bold uppercase tracking-wider text-ink/40 transition-colors hover:text-ink"
      >
        Dismiss
      </button>
    </motion.div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(null);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const sendEmail = (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    /* emailjs.sendForm call — untouched, same service/template/key as before */
    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, e.target, PUBLIC_KEY).then(
      () => {
        setSending(false);
        setToast({ type: "success", message: "Message sent — I'll get back to you soon." });
        setForm({ name: "", email: "", subject: "", message: "" });
        e.target.reset();
      },
      (error) => {
        setSending(false);
        setToast({ type: "error", message: "Something went wrong — please email me directly." });
        console.error("EmailJS error:", error?.text || error);
      }
    );
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-ink py-24 sm:py-28 lg:py-32" aria-label="Contact">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-grid-dark opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_100%,black,transparent)]" />
        <div className="absolute -bottom-40 left-1/2 h-[26rem] w-[46rem] -translate-x-1/2 rounded-full bg-accent/[0.16] blur-[140px]" />
      </div>

      <div className="section-shell">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="section-eyebrow-dark">Contact</span>
          </Reveal>
          <TextReveal
            as="h2"
            text="Let's build something worth shipping."
            className="heading-display mt-6 text-white"
            delay={0.1}
          />
          <Reveal delay={0.3}>
            <p className="mx-auto mt-6 max-w-xl leading-relaxed text-white/55">
              Have a product to build, a problem to solve, or just want to talk shop? My inbox is open — I read
              everything myself.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <Magnetic className="mt-9 block text-center sm:inline-block">
            <a
              href={`mailto:${EMAIL}`}
              className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-7 py-4 font-grotesk text-base font-semibold text-white transition-all duration-300 hover:border-accent hover:bg-accent hover:shadow-lift sm:text-lg"
            >
              <span className="relative flex size-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />
              </span>
              {EMAIL}
            </a>
            </Magnetic>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 sm:mt-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Info panel */}
          <Reveal className="flex flex-col gap-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
              <h3 className="font-grotesk text-lg font-bold text-white">Direct lines</h3>
              <ul className="mt-6 space-y-4">
                {[
                  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
                  { label: "Phone", value: "+91 70285 07985", href: `tel:+91${IDENTITY.phone}` },
                  { label: "LinkedIn", value: "mayur-borse", href: IDENTITY.linkedin },
                  { label: "GitHub", value: "@Mayur111-code", href: IDENTITY.github },
                  { label: "Twitter / X", value: "@mayurborse", href: IDENTITY.twitter },
                ].map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between gap-4 rounded-xl border border-transparent px-4 py-3 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.05]"
                    >
                      <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/40">{c.label}</span>
                      <span className="truncate text-sm font-semibold text-white/80 transition-colors group-hover:text-accent-light">
                        {c.value}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-accent/25 bg-accent/[0.08] p-8">
              <p className="font-serif text-xl italic leading-snug text-white/90">
                &ldquo;The best time to start a product was last year. The second best time is this message.&rdquo;
              </p>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-accent-light">Usually replies within a day</p>
            </div>
          </Reveal>

          {/* Form — same emailjs wiring, refined UI */}
          <Reveal delay={0.1}>
            <form
              onSubmit={sendEmail}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur sm:p-10"
              aria-label="Contact form"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-white/50">
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Ada Lovelace"
                    value={form.name}
                    onChange={handleChange}
                    className="input-base-dark"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-white/50">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={handleChange}
                    className="input-base-dark"
                  />
                </div>
              </div>
              <div className="mt-5">
                <label htmlFor="subject" className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-white/50">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Project inquiry, collaboration, opportunity…"
                  value={form.subject}
                  onChange={handleChange}
                  className="input-base-dark"
                />
              </div>
              <div className="mt-5">
                <label htmlFor="message" className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-white/50">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  placeholder="Tell me about what you're building…"
                  value={form.message}
                  onChange={handleChange}
                  className="input-base-dark resize-y"
                />
              </div>
              <Magnetic className="mt-7 block" maxShift={6}>
                <button
                  type="submit"
                  disabled={sending}
                  className="btn-primary group w-full disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {sending ? (
                    <>
                      <FiLoader className="size-4 animate-spin" aria-hidden="true" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Message
                      <FiSend className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </>
                  )}
                </button>
              </Magnetic>
              <p className="mt-4 text-center text-xs text-white/35">
                Powered by EmailJS — your message goes straight to my inbox.
              </p>
            </form>
          </Reveal>
        </div>
      </div>

      <AnimatePresence>{toast && <Toast type={toast.type} message={toast.message} onClose={() => setToast(null)} />}</AnimatePresence>
    </section>
  );
}

Toast.propTypes = {
  type: PropTypes.oneOf(["success", "error"]).isRequired,
  message: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
};
