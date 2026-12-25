import { Variants } from "framer-motion";

/** Quick attack, long soft release. */
export const softEase = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

export const defaultTransition = {
  duration: 0.9,
  ease: softEase,
};

export const viewportOnce = {
  once: true,
  amount: 0.15,
};
