import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

export type SwappingTextDirection = "up" | "down";

interface SwappingTextProps {
  text: string | string[];
  direction?: SwappingTextDirection;
  stagger?: number;
  duration?: number;
  className?: string;
}

export function SwappingText({
  text,
  direction = "up",
  stagger = 0.055,
  duration = 2400,
  className,
}: SwappingTextProps) {
  const words = Array.isArray(text) ? text : [text];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length <= 1) return undefined;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, duration);

    return () => window.clearInterval(timer);
  }, [duration, words.length]);

  const currentWord = words[index % words.length] ?? "";
  const chars = Array.from(currentWord);
  const enterY = direction === "up" ? "105%" : "-105%";
  const exitY = direction === "up" ? "-105%" : "105%";

  const wordVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: stagger,
      },
    },
    exit: {
      transition: {
        staggerChildren: stagger,
      },
    },
  };

  const charVariants = {
    initial: { y: enterY, opacity: 0 },
    animate: {
      y: "0%",
      opacity: 1,
      transition: {
        duration: 0.36,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
    exit: {
      y: exitY,
      opacity: 0,
      transition: {
        duration: 0.32,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <span
      className={cn(
        "relative inline-grid justify-items-center overflow-hidden align-bottom leading-[1.18]",
        className
      )}
      aria-live="polite"
    >
      {/* Reserve max width across all words to prevent layout shift */}
      {words.map((word) => (
        <span
          key={word}
          aria-hidden="true"
          className="invisible col-start-1 row-start-1 whitespace-nowrap select-none"
        >
          {word}
        </span>
      ))}

      <span className="col-start-1 row-start-1 inline-flex justify-center whitespace-nowrap">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={`${currentWord}-${index}`}
            variants={wordVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="inline-flex whitespace-nowrap"
            aria-label={currentWord}
          >
            {chars.map((char, charIdx) => (
              <motion.span
                key={`${char}-${charIdx}`}
                aria-hidden="true"
                variants={charVariants}
                className="inline-block"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
