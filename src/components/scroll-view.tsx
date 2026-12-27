"use client";

import { UseInViewOptions, motion } from "motion/react";
import { InView } from "./motion-primitives/in-view";

export function ScrollView({
  children,
  stagger = false,
  delay = 0,
  viewMargin = "0px 0px -40px 0px",
}: {
  children: React.ReactNode;
  stagger?: boolean;
  delay?: number;
  viewMargin?: UseInViewOptions["margin"];
}) {
  return (
    <InView
      variants={{
        hidden: { opacity: 0, y: 10 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            delay: delay,
            staggerChildren: stagger ? 0.05 : 0,
            duration: 0.4,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      viewOptions={{ once: true, margin: viewMargin }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </InView>
  );
}

export function ScrollViewStaggerWrapper({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 8 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
