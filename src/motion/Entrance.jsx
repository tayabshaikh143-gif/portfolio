import { m, useReducedMotion } from "motion/react";
import { EASE_OUT } from "./presets";

/**
 * A small entrance animation for elements visible on first paint.
 *
 * Use this for hero content rather than scroll reveals. When reduced motion is
 * enabled, content renders in its final state without movement.
 */
export default function Entrance({
  children,
  className,
  as = "div",
  delay = 0,
  duration = 0.95,
  y = 18,
  fade = true,
  ...rest
}) {
  const reduceMotion = useReducedMotion();
  const Component = m[as] || m.div;

  const hidden = { opacity: fade ? 0 : 1 };
  const visible = { opacity: 1 };

  if (y) {
    hidden.y = y;
    visible.y = 0;
  }

  return (
    <Component
      className={className}
      initial={reduceMotion ? false : hidden}
      animate={reduceMotion ? undefined : visible}
      transition={{ duration, delay, ease: EASE_OUT }}
      {...rest}
    >
      {children}
    </Component>
  );
}
