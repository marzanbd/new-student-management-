import { motion, useReducedMotion, useScroll, useSpring, type HTMLMotionProps } from 'motion/react';
import type { ReactNode } from 'react';
import { DUSK_EASE } from '../utils/motion';

interface DuskRevealProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  y?: number;
  scale?: number;
}

export function DuskReveal({
  children,
  delay = 0,
  y = 28,
  scale = 0.985,
  className = '',
  ...rest
}: DuskRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0.08, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.62, delay, ease: DUSK_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function DuskStaggerList({
  children,
  className = '',
  delayChildren = 0.05,
  staggerChildren = 0.06
}: {
  children: ReactNode;
  className?: string;
  delayChildren?: number;
  staggerChildren?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: { delayChildren, staggerChildren }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function DuskStaggerItem({
  children,
  className = ''
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0.08, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.48, ease: DUSK_EASE }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function DuskWeekBar({
  heightPercent,
  isHighlight,
  delay = 0
}: {
  heightPercent: number;
  isHighlight: boolean;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { scaleY: 0.06, opacity: 0.4 }}
      whileInView={{ scaleY: 1, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.72, delay, ease: DUSK_EASE }}
      style={{
        height: `${heightPercent}%`,
        transformOrigin: 'bottom center'
      }}
      className={`w-full rounded-t-[6px] ${
        isHighlight ? 'bg-accent-2' : 'bg-accent'
      }`}
    />
  );
}

export function ScrollProgressLine() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: 'left center' }}
      className="h-[2px] w-full bg-accent"
    />
  );
}
