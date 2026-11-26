import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import { EASE_OUT } from "./presets";

/**
 * Global motion preferences.
 *
 * "user" respects the operating-system reduced-motion setting. Motion still
 * animates opacity, but transform-based movement is skipped for visitors who
 * ask for reduced motion.
 */
export default function MotionProvider({ children }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.9, ease: EASE_OUT }}
    >
      <LazyMotion features={domAnimation} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}
