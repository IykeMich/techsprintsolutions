"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const buildVariants = (y: number): Variants => ({
  hidden: { opacity: 0, y },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
});

export default function Reveal({
  children,
  y = 20,
  delay = 0,
  once = true,
  amount = 0.2,
  className,
  as = "div",
}: {
  children: ReactNode;
  y?: number;
  delay?: number;
  once?: boolean;
  amount?: number;
  className?: string;
  as?: "div" | "span" | "section" | "p" | "li" | "article" | "header" | "h1" | "h2" | "h3";
}) {
  const Component = motion[as];
  const variants = buildVariants(y);

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      variants={variants}
      transition={{ delay }}
    >
      {children}
    </Component>
  );
}
