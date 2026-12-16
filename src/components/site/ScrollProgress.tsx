import { motion, useScroll, useSpring } from 'motion/react';

/** Thin crimson bar at the top of the viewport that tracks page scroll. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, mass: 0.3 });

  return (
    <motion.div
      aria-hidden="true"
      data-print-hide
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-signal shadow-[0_0_12px_rgba(255,0,51,0.9)]"
      style={{ scaleX }}
    />
  );
}
