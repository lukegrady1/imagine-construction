"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

export const fadeUp = {
  initial: { opacity: 0, y: 30 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, margin: "-100px" } as const,
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } as const,
};

export function MotionDiv(props: HTMLMotionProps<"div">) {
  return <motion.div {...props} />;
}

export function MotionSection(props: HTMLMotionProps<"section">) {
  return <motion.section {...props} />;
}

export function MotionBlockquote(props: HTMLMotionProps<"blockquote">) {
  return <motion.blockquote {...props} />;
}

export function MotionH1(props: HTMLMotionProps<"h1">) {
  return <motion.h1 {...props} />;
}

export function MotionP(props: HTMLMotionProps<"p">) {
  return <motion.p {...props} />;
}

export { motion, AnimatePresence } from "framer-motion";
