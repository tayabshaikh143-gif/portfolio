import { m, useReducedMotion } from "motion/react";
import { EASE_OUT } from "./presets";

/**
 * A line of display text that rises from behind a mask.
 *
 * Keep the inner text as the only content. The surrounding CSS supplies the
 * margin/padding needed to avoid clipping descenders.
 */
export default function MaskedLine({
  children,
  className = "",
  delay = 0,
  duration = 1.25,
}) {
  const reduceMotion = useReducedMotion();

  return (
    <span className={`masked-line ${className}`.trim()}>
      <m.span
        className="masked-line__inner"
        initial={reduceMotion ? false : { y: "112%" }}
        animate={reduceMotion ? undefined : { y: "0%" }}
        transition={{ duration, delay, ease: EASE_OUT }}
      >
        {children}
      </m.span>
    </span>
  );
}
