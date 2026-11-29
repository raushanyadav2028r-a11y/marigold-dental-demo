"use client";

import React, { useSyncExternalStore } from "react";
import { motion, type Variants } from "framer-motion";

export const motionEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(notify: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => true
  );
}

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  direction?: "up" | "none";
  className?: string;
}

// Keep the server-rendered resting state visible. Keyframes run only on entry.
export function FadeIn({ children, delay = 0, duration = 0.4, direction = "up", className }: FadeInProps) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={reduced ? undefined : { opacity: [0.85, 1], y: [direction === "up" ? 6 : 0, 0] }}
      viewport={{ once: true }}
      transition={{ duration, delay, ease: motionEase }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({ children, staggerDelay = 0.04, className }: {
  children: React.ReactNode;
  staggerDelay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={reduced ? undefined : "show"}
      viewport={{ once: true }}
      variants={{ show: { transition: { staggerChildren: Math.min(staggerDelay, 0.045) } } }}
    >
      {children}
    </motion.div>
  );
}

const itemVariants: Variants = {
  show: { opacity: [0.85, 1], y: [5, 0], transition: { duration: 0.32, ease: motionEase } },
};

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className} variants={itemVariants}>{children}</motion.div>;
}
