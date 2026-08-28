import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          aria-label="Loading"
        >
          <div className="relative flex h-44 w-44 items-center justify-center">
            {/* Rotating conic gradient ring */}
            <svg
              className="absolute inset-0 h-full w-full -rotate-90"
              viewBox="0 0 140 140"
            >
              <defs>
                <linearGradient id="loaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="50%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#22d3ee" />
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
              className="h-20 w-20 object-contain drop-shadow-lg"
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          {/* Progress label */}
          <div className="mt-8 overflow-hidden">
            <motion.p
              key={progress}
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="font-grotesk text-sm font-semibold tracking-[0.3em] text-white/70"
            >
              {progress}%
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
