import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

// Thin line at the very top showing how far down the page you are.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-slate-900 dark:bg-white"
    />
  );
}
