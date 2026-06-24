"use client";

import { motion, type MotionProps } from "framer-motion";
import { useInView } from "react-intersection-observer";
import type { PropsWithChildren } from "react";

type Props = PropsWithChildren<{
  className?: string;
  once?: boolean;
  amount?: number;
  delay?: number;
}>;

const variants: NonNullable<MotionProps["variants"]> = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function ScrollReveal({
  children,
  className,
  once = true,
  amount = 0.2,
  delay = 0,
}: Props) {
  const { ref, inView } = useInView({
    triggerOnce: once,
    threshold: amount,
  });

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={variants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

