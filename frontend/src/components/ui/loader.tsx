"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface LoaderOneProps {
  className?: string;
}

/** Animated three-dot loader (Aceternity LoaderOne). */
export function LoaderOne({ className }: LoaderOneProps) {
  const transition = (delay: number) => ({
    duration: 1,
    repeat: Infinity,
    repeatType: "loop" as const,
    delay,
    ease: "easeInOut" as const,
  });

  return (
    <div
      className={cn("flex items-center justify-center gap-2 pb-2.5", className)}
      aria-hidden="true"
    >
      <motion.span
        initial={{ y: 0 }}
        animate={{ y: [0, 10, 0] }}
        transition={transition(0)}
        className="h-3.5 w-3.5 rounded-full border border-neutral-300 bg-gradient-to-b from-neutral-400 to-neutral-300"
      />
      <motion.span
        initial={{ y: 0 }}
        animate={{ y: [0, 10, 0] }}
        transition={transition(0.2)}
        className="h-3.5 w-3.5 rounded-full border border-neutral-300 bg-gradient-to-b from-neutral-400 to-neutral-300"
      />
      <motion.span
        initial={{ y: 0 }}
        animate={{ y: [0, 10, 0] }}
        transition={transition(0.4)}
        className="h-3.5 w-3.5 rounded-full border border-neutral-300 bg-gradient-to-b from-neutral-400 to-neutral-300"
      />
    </div>
  );
}
