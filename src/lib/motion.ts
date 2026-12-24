import { animate } from "motion/mini";

/** The site's one feel: quick, and settles without a bounce. */
export const crisp = { duration: 0.24, ease: [0.2, 0.8, 0.2, 1] as const };

export const prefersCalm = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;

export { animate };
