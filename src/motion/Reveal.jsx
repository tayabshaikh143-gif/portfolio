import { m, useReducedMotion } from "motion/react";
import { EASE_OUT, MOTION } from "./presets";

/**
 * Scroll-triggered reveal.
 *
 * The element is hidden until it first enters the viewport, then moves once
 * into place. `amount` controls how much of the element must be visible before
 * the animation starts.
 */
export default function Reveal({
  children,
  className,
  as = "div",
  delay = 0,
  duration = MOTION.duration,
  y = MOTION.distance,
  amount = MOTION.amount,
  once = true,
  ...rest
}) {
  const reduceMotion = useReducedMotion();
  const Component = m[as] || m.div;

  const hidden = { opacity: 0 };
  const visible = { opacity: 1 };

  if (y) {
    hidden.y = y;
    visible.y = 0;
  }

  return (
    <Component
      className={className}
      initial={reduceMotion ? false : hidden}
      whileInView={reduceMotion ? undefined : visible}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: EASE_OUT }}
      {...rest}
    >
      {children}
    </Component>
  );
}
