"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function AnimatedLoader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress - optimized to be faster
    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + (100 - prev) / 5;
        return newProgress > 99 ? 100 : newProgress;
      });
    }, 50);

    // Simulate loading completion - reduced time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-br from-primary/90 via-primary to-primary/80"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: 0.5,
              ease: "easeInOut",
            },
          }}
        >
          <div
            className="absolute inset-0 bg-[radial-gradient(#fff_1px,transparent_1px)] opacity-20"
            style={{ backgroundSize: "20px 20px" }}
          ></div>
          <div className="flex flex-col items-center">
            {/* Logo Animation */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mb-8"
            >
              <div className="relative">
                <motion.div
                  // Make the border larger and farther from the logo
                  className="absolute -inset-3 md:-inset-4 rounded-full border-2 border-white/30"
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [1, 0.8, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                />
                <img
                  src="/sn-tech-logo-white.png"
                  alt="SN Tech Business Solutions"
                  className="h-16 md:h-20" // reduced from h-20 md:h-24
                />
              </div>
            </motion.div>

            {/* Progress Bar - Simplified */}
            <div className="relative h-1 w-64 overflow-hidden rounded-full bg-white/20">
              <motion.div
                className="absolute left-0 top-0 h-full rounded-full bg-white"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeInOut" }}
              />
            </div>

            {/* Loading Text */}
            <motion.div
              className="mt-4 text-white/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <span className="text-sm">Loading</span>
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              >
                ...
              </motion.span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
