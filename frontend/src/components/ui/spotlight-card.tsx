import React, { useCallback, useRef } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type BaseSpotlightProps = {
  children: React.ReactNode;
  className?: string;
  index?: number;
  spotlightColor?: string;
  onMouseEnter?: React.MouseEventHandler<HTMLElement>;
  onMouseLeave?: React.MouseEventHandler<HTMLElement>;
  onMouseMove?: React.MouseEventHandler<HTMLElement>;
};

type AnchorSpotlightProps = BaseSpotlightProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseSpotlightProps> & {
    as: "a";
  };

type ArticleSpotlightProps = BaseSpotlightProps &
  Omit<React.HTMLAttributes<HTMLElement>, keyof BaseSpotlightProps> & {
    as: "article";
  };

type DivSpotlightProps = BaseSpotlightProps &
  Omit<React.HTMLAttributes<HTMLDivElement>, keyof BaseSpotlightProps> & {
    as?: "div";
  };

type SpotlightCardProps =
  | AnchorSpotlightProps
  | ArticleSpotlightProps
  | DivSpotlightProps;

export function SpotlightCard({
  as = "div",
  children,
  className,
  index = 0,
  spotlightColor = "rgba(139, 92, 246, 0.11)",
  onMouseMove,
  onMouseLeave,
  onMouseEnter,
  style,
  ...rest
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const el = cardRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
        el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
        el.style.setProperty("--spot-opacity", "1");
      }
      onMouseMove?.(e);
    },
    [onMouseMove]
  );

  const handleMouseLeave = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const el = cardRef.current;
      if (el) {
        el.style.setProperty("--spot-opacity", "0");
      }
      onMouseLeave?.(e);
    },
    [onMouseLeave]
  );

  const motionProps = {
    initial: { opacity: 0, y: 24, scale: 0.98 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true, amount: 0.18 },
    transition: {
      duration: 0.52,
      delay: index * 0.08,
      ease: [0.22, 1, 0.36, 1] as const,
    },
    whileHover: {
      y: -5,
      transition: { type: "spring" as const, stiffness: 360, damping: 24 },
    },
    whileTap: {
      scale: 0.988,
      transition: { duration: 0.12 },
    },
  };

  const mergedStyle = {
    "--spot-color": spotlightColor,
    ...style,
  } as React.CSSProperties;

  const sharedClass = cn("spotlight-card-surface", className);

  const spotlightOverlay = (
    <span className="spotlight-card-glow" aria-hidden="true" />
  );

  if (as === "a") {
    return (
      <motion.a
        ref={cardRef as React.RefObject<HTMLAnchorElement>}
        className={sharedClass}
        style={mergedStyle}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={onMouseEnter}
        {...motionProps}
        {...(rest as Record<string, unknown>)}
      >
        {spotlightOverlay}
        {children}
      </motion.a>
    );
  }

  if (as === "article") {
    return (
      <motion.article
        ref={cardRef as React.RefObject<HTMLElement>}
        className={sharedClass}
        style={mergedStyle}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={onMouseEnter}
        {...motionProps}
        {...(rest as Record<string, unknown>)}
      >
        {spotlightOverlay}
        {children}
      </motion.article>
    );
  }

  return (
    <motion.div
      ref={cardRef as React.RefObject<HTMLDivElement>}
      className={sharedClass}
      style={mergedStyle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={onMouseEnter}
      {...motionProps}
      {...(rest as Record<string, unknown>)}
    >
      {spotlightOverlay}
      {children}
    </motion.div>
  );
}
