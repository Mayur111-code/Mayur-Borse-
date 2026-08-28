import { motion } from "framer-motion";
import { FiArrowUpRight, FiGrid, FiLayers, FiCode, FiTerminal } from "react-icons/fi";

const highlights = [
  { Icon: FiCode, title: "MERN Specialist", text: "React.js, Node.js, Express.js & MongoDB" },
  { Icon: FiLayers, title: "Full-Stack Mindset", text: "From pixel to database & deployment" },
  { Icon: FiGrid, title: "Clean, Scalable Code", text: "Focused on best practices & maintainability" },
];

const idChips = ["React", "Node.js", "Express", "MongoDB", "REST API", "Git", "Tailwind CSS"];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-0 top-1/3 h-72 w-72 animate-blob rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="section-shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Visual side: profile + terminal card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="absolute inset-0 -z-10 translate-x-5 translate-y-5 rounded-3xl border-2 border-dashed border-accent/30" />
          <img
            src="/assets/about-me.png"
            alt="About Me illustration"
            loading="lazy"
            className="h-auto w-full rounded-3xl object-contain"
          />

          {/* Terminal identity card */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -right-2 w-60 rounded-2xl border border-ink/10 bg-white/90 p-4 shadow-lift backdrop-blur sm:-right-4"
          >
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="mt-3 font-mono text-xs leading-relaxed text-ink/80">
              <p className="flex items-center gap-1.5">
                <FiTerminal className="h-3.5 w-3.5 text-accent" />
                <span className="text-accent">$</span> whoami
              </p>
              <p className="mt-1 text-ink">{"Full-Stack Dev » MERN"}</p>
              <p className="mt-1 text-ink/50">{"status: building web experiences"}</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-eyebrow">About Me</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-2xl mt-4"
          >
            Turning ideas into <span className="text-gradient">fully functional products</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-6 text-base leading-relaxed text-zinc-500"
          >
            I&apos;m a dedicated MERN Stack Developer who loves building clean, fast, and
            user-friendly web applications. I specialize in{" "}
            <span className="font-semibold text-ink">React.js, Node.js, Express.js, and MongoDB</span>{" "}
            and enjoy turning ideas into fully functional products.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-4 text-base leading-relaxed text-zinc-500"
          >
            My journey started with curiosity for how websites work and grew into a passion
            for modern UI/UX, optimized backends, and complete full-stack projects. I
            focus on writing clean, scalable code.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 text-base leading-relaxed text-zinc-500"
          >
            I&apos;ve worked on AI assistants, chat applications, and full-stack platforms, and
            I&apos;m currently exploring{" "}
            <span className="font-semibold text-ink">cloud deployment, API integrations, and advanced JavaScript patterns</span>.
            Beyond code, I enjoy crafting UI designs and sharing knowledge.
          </motion.p>

          {/* Identity chips */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 flex flex-wrap gap-2"
          >
            {idChips.map((chip) => (
              <span
                key={chip}
                className="cursor-default rounded-full border border-ink/[0.08] bg-ink/[0.03] px-3 py-1 text-xs font-medium text-ink/70 transition-colors duration-300 hover:border-accent/40 hover:bg-accent/5 hover:text-accent"
              >
                {chip}
              </span>
            ))}
          </motion.div>

          {/* Highlights */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
            className="mt-8 grid gap-3 sm:grid-cols-3"
          >
            {highlights.map(({ Icon, title, text }, i) => (
              <motion.div
                key={i}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-ink/[0.07] bg-white/70 p-4 backdrop-blur transition-all duration-300 hover:border-accent/30 hover:shadow-card"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 font-grotesk text-sm font-bold text-ink">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-500">{text}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8"
          >
            <a
              href="https://www.linkedin.com/in/mayur-borse-88b802367/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-light"
            >
              Connect on LinkedIn
              <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
