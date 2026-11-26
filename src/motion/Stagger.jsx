import { m, useReducedMotion } from "motion/react";
import { EASE_OUT, MOTION } from "./presets";

/**
 * Stagger a group of cards or list items on first scroll into view.
 *
 * Pair `Stagger` with `StaggerItem` children. The parent owns the timing, so
 * items remain easy to reorder.
 */
export function Stagger({
  children,
  className,
  as = "div",
  amount = MOTION.amount,
  delayChildren = 0.04,
  staggerChildren = MOTION.stagger,
  once = true,
  ...rest
}) {
  const reduceMotion = useReducedMotion();
  const Component = m[as] || m.div;

  const variants = {
    hidden: {},
    show: {
      transition: {
        delayChildren,
        staggerChildren,
      },
    },
  };

  return (
    <Component
      className={className}
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "show"}
      viewport={{ once, amount }}
      variants={reduceMotion ? undefined : variants}
      {...rest}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
  y = 16,
  duration = 0.78,
  ...rest
}) {
  const reduceMotion = useReducedMotion();
  const Component = m[as] || m.div;

  const hidden = { opacity: 0 };
  const visible = {
    opacity: 1,
    transition: { duration, ease: EASE_OUT },
  };

  if (y) {
    hidden.y = y;
    visible.y = 0;
  }

  return (
    <Component
      className={className}
      variants={reduceMotion ? undefined : { hidden, show: visible }}
      {...rest}
    >
      {children}
    </Component>
  );
}
