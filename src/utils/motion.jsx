import { motion } from "framer-motion";
import PropTypes from "prop-types";

/* Shared, lightweight motion primitives used across the site.
   Everything is subtle, fast, and honors prefers-reduced-motion
   via CSS + Framer's built-in reduced-motion support. */

export const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease: "easeOut" } },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export const stagger = (staggerChildren = 0.08, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

/* Scroll-triggered wrapper used by most sections */
const TAG_MAP = { div: motion.div, li: motion.li, article: motion.article, section: motion.section, figure: motion.figure };

export function Reveal({ children, className = "", delay = 0, y = 26, once = true, as = "div", ...rest }) {
  const Tag = TAG_MAP[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* Word-by-word text reveal for display headings */
export function TextReveal({ text, className = "", wordClassName = "", delay = 0, as: Tag = "span" }) {
  const words = String(text).split(" ");
  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className={`inline-block ${wordClassName}`}
            initial={{ y: "108%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.75, delay: delay + i * 0.055, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export default motion;

Reveal.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  delay: PropTypes.number,
  y: PropTypes.number,
  once: PropTypes.bool,
  as: PropTypes.string,
};

Reveal.defaultProps = {
  className: "",
  delay: 0,
  y: 26,
  once: true,
  as: "div",
};

TextReveal.propTypes = {
  text: PropTypes.string.isRequired,
  className: PropTypes.string,
  wordClassName: PropTypes.string,
  delay: PropTypes.number,
  as: PropTypes.string,
};

TextReveal.defaultProps = {
  className: "",
  wordClassName: "",
  delay: 0,
  as: "span",
};
