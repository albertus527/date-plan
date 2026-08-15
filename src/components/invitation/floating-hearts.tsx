"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Gentle floating hearts drifting up in the background.
 * Positions are index-derived so server and client markup match.
 * Renders nothing when the user prefers reduced motion.
 */
export function FloatingHearts({ count = 10 }: { count?: number }) {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) return null;

  const hearts = Array.from({ length: count }, (_, i) => ({
    left: `${(i * 37 + 6) % 100}%`,
    size: 14 + ((i * 23) % 22),
    delay: ((i * 41) % 60) / 10,
    duration: 9 + ((i * 17) % 8),
    opacity: 0.12 + ((i * 13) % 20) / 100,
  }));

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {hearts.map((h, i) => (
        <motion.span
          key={i}
          className="absolute -bottom-10 text-(--romance-heart)"
          style={{ left: h.left, fontSize: h.size, opacity: h.opacity }}
          initial={{ y: 0, rotate: -10 }}
          animate={{ y: "-115vh", rotate: [-10, 10, -6] }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ♥
        </motion.span>
      ))}
    </div>
  );
}
