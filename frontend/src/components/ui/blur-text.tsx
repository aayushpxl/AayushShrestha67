import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { KineticText } from "@/components/ui/kinetic-text";

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

export function BlurText({
  text,
  className,
  delay = 0,
  stagger = 0.055,
  immediate = false,
}: BlurTextProps) {
  const words = text.split(" ");

  return (
    <span className={cn("inline", className)}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <motion.span
            className="inline-block will-change-transform"
            initial={{ opacity: 0, y: 14, filter: "blur(7px)" }}
            {...(immediate
              ? { animate: { opacity: 1, y: 0, filter: "blur(0px)" } }
              : {
                  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
                  viewport: { once: true, amount: 0.45 },
                })}
            transition={{
              duration: 0.56,
              delay: delay + idx * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
          {idx < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </span>
  );
}

interface RevealUpProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
}

export function RevealUp({
  children,
  className,
  delay = 0,
  y = 18,
  immediate = false,
}: RevealUpProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(4px)" }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0, filter: "blur(0px)" } }
        : {
            whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
            viewport: { once: true, amount: 0.25 },
          })}
      transition={{
        duration: 0.58,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

export type HeadlineEntry = readonly [string, string] | string;

interface RotatingHeadlineProps {
  lines: readonly HeadlineEntry[];
  intervalMs?: number;
  className?: string;
}

const headlineContainerVariants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.025,
    },
  },
};

const headlineWordVariants = {
  initial: { opacity: 0, y: 12, filter: "blur(7px)" },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.52,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    filter: "blur(6px)",
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function RotatingHeadline({
  lines,
  intervalMs = 120000,
  className,
}: RotatingHeadlineProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (lines.length <= 1) return undefined;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % lines.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [intervalMs, lines.length]);

  const current = lines[index % lines.length];
  const segments = Array.isArray(current) ? current : [current];

  return (
    <AnimatePresence mode="wait" initial={true}>
      <motion.span
        key={index}
        variants={headlineContainerVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className={cn("inline-block", className)}
      >
        {segments.map((segment, segIdx) => (
          <React.Fragment key={segIdx}>
            {segIdx > 0 && <br />}
            <motion.span
              variants={headlineWordVariants}
              className="inline-block will-change-transform"
            >
              <KineticText
                text={segment}
                wrap
                baseWeight={800}
                hoverWeight={220}
                radius={95}
              />
            </motion.span>
          </React.Fragment>
        ))}
      </motion.span>
    </AnimatePresence>
  );
}
