import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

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
