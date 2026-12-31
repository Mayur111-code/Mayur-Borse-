import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* Premium loading transition — progress ring, then a curtain lift. */
export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let value = 0;
    const interval = setInterval(() => {
      value += Math.random() * 18 + 8;
      if (value >= 100) {
        value = 100;
        clearInterval(interval);
        setTimeout(() => setDone(true), 450);
      }
      setProgress(Math.floor(value));
    }, 160);

    return () => clearInterval(interval);
  }, []);

  const circumference = 2 * Math.PI * 56;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          exit={{ y: "-100%", borderBottomLeftRadius: "50% 8%", borderBottomRightRadius: "50% 8%" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          aria-label="Loading"
        >
          <motion.div
            exit={{ opacity: 0, y: -18, transition: { duration: 0.3, ease: "easeIn" } }}
            className="relative flex h-44 w-44 items-center justify-center"
          >
            {/* Rotating conic gradient ring */}
            <svg
              className="absolute inset-0 h-full w-full -rotate-90"
              viewBox="0 0 140 140"
            >
              <defs>
                <linearGradient id="loaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2E5BFF" />
                  <stop offset="100%" stopColor="#6E8DFF" />
                </linearGradient>
              </defs>
              <circle
                cx="70"
                cy="70"
                r="56"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="5"
              />
              <motion.circle
                cx="70"
                cy="70"
                r="56"
                fill="none"
                stroke="url(#loaderGrad)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                animate={{ strokeDashoffset: circumference - (progress / 100) * circumference }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </svg>

            {/* Logo inside */}
            <motion.img
              src="/assets/mylogo.png"
              alt="Mayur Borse logo"
              className="h-16 w-auto object-contain opacity-90"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          {/* Progress label */}
          <motion.div
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="mt-8 overflow-hidden"
          >
            <motion.p
              key={progress}
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="font-grotesk text-sm font-semibold tracking-[0.3em] text-white/70"
            >
              {progress}%
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
