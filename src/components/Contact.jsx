import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import emailjs from "emailjs-com";
import { FiArrowRight } from "react-icons/fi";
import { IoMdMail } from "react-icons/io";
import { FaPhone } from "react-icons/fa6";
import {
  AiOutlineCheckCircle,
  AiOutlineCloseCircle,
  AiOutlineLoading3Quarters,
} from "react-icons/ai";
import { EMAIL, PHONE, socials } from "../data";

const fieldClasses =
  "input-base focus:border-accent focus:ring-4 focus:ring-accent/15";

export default function Contact() {
  const ref = useRef(null);
  const formRef = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  const [toast, setToast] = useState({ show: false, message: "", type: "" });
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_0tr9xph",
        "template_lwg49vq",
        formRef.current,
        "NH63AjAgr9XeSosyj"
      )
      .then(() => {
        setLoading(false);
        setToast({
          show: true,
          message: "Your message has been successfully sent! 🚀",
          type: "success",
        });
        formRef.current.reset();
        hideToast();
      })
      .catch(() => {
        setLoading(false);
        setToast({
          show: true,
          message: "Failed to send message. Try again!",
          type: "error",
        });
        hideToast();
      });
  };

  const hideToast = () => {
    setTimeout(() => {
      setToast({ show: false, message: "", type: "" });
    }, 3500);
  };

  return (
    <>
      {/* Toast notification */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: -30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            role="status"
            aria-live="polite"
            className={`fixed top-5 right-5 z-[90] flex items-center gap-3 rounded-2xl border px-5 py-4 font-semibold text-white shadow-xl ${
              toast.type === "success"
                ? "border-emerald-300/40 bg-emerald-600"
                : "border-red-300/40 bg-red-600"
            }`}
          >
            {toast.type === "success" ? (
              <AiOutlineCheckCircle size={26} />
            ) : (
              <AiOutlineCloseCircle size={26} />
            )}
            <span className="text-sm">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <section id="contact" ref={ref} className="relative overflow-hidden py-16 sm:py-20 lg:py-28">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-0 bottom-10 h-72 w-72 animate-blob rounded-full bg-acc-alt/10 blur-3xl" />
          <div className="absolute right-10 top-16 h-64 w-64 animate-blob rounded-full bg-accent/10 blur-3xl [animation-delay:3s]" />
        </div>

        <div className="section-shell">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="section-eyebrow">Contact</span>
            <h2 className="heading-2xl mt-4">
              Let&apos;s <span className="text-gradient">work together</span>
            </h2>
            <p className="mt-4 text-base text-zinc-500">
              Have a project in mind or want to collaborate? I&apos;d love to hear from you —
              fill in the form and I&apos;ll get back to you.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
            {/* Info side */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <h3 className="font-grotesk text-2xl font-bold tracking-tight">
                Let&apos;s{" "}
                <span className="text-gradient">talk</span> for
                <br /> something special
              </h3>
              <p className="mt-4 max-w-sm text-base text-zinc-500">
                I seek to push the limits of creativity to create high-engaging,
                user-friendly experiences.
              </p>

              {/* Contact details */}
              <div className="mt-8 space-y-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="group flex items-center gap-4 rounded-2xl border border-ink/[0.07] bg-white/70 p-4 backdrop-blur transition-all duration-300 hover:border-accent/30 hover:shadow-card"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                    <IoMdMail className="h-5 w-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                      Email
                    </span>
                    <span className="text-sm font-semibold text-ink">{EMAIL}</span>
                  </span>
                </a>

                <a
                  href={`tel:${PHONE}`}
                  className="group flex items-center gap-4 rounded-2xl border border-ink/[0.07] bg-white/70 p-4 backdrop-blur transition-all duration-300 hover:border-accent/30 hover:shadow-card"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                    <FaPhone className="h-5 w-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                      Phone
                    </span>
                    <span className="text-sm font-semibold text-ink">{PHONE}</span>
                  </span>
                </a>
              </div>

              {/* Socials */}
              <div className="mt-8">
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">Connect</p>
                <div className="mt-3 flex items-center gap-3">
                  {socials.map(({ Icon, link, label }, i) => (
                    <a
                      key={i}
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink/10 bg-white/70 text-ink/70 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-white hover:shadow-lift"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Form side */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="glass-card p-6 shadow-card lg:p-8"
            >
              <form ref={formRef} onSubmit={sendEmail} className="space-y-4 lg:space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      required
                      className={fieldClasses}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@email.com"
                      required
                      className={fieldClasses}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="website" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Website <span className="normal-case text-zinc-400">(if exists)</span>
                  </label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    placeholder="https://yourwebsite.com"
                    className={fieldClasses}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    How can I help?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project…"
                    required
                    rows="5"
                    className={`${fieldClasses} resize-none`}
                  ></textarea>
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="btn-primary group w-full !py-4 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <AiOutlineLoading3Quarters className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                      Send Message
                      <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
