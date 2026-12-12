import React, { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface KineticTextProps {
  text: string;
  className?: string;
  baseWeight?: number;
  hoverWeight?: number;
  radius?: number;
}

export function KineticText({
  text,
  className,
  baseWeight = 780,
  hoverWeight = 220,
  radius = 68,
}: KineticTextProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [weights, setWeights] = useState<number[] | null>(null);
  const [lifts, setLifts] = useState<number[] | null>(null);

  const chars = Array.from(text);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLSpanElement>) => {
      if (
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const pointerX = e.clientX;
      const sigma = radius * 0.55;
      const twoSigmaSq = 2 * sigma * sigma;

      const nextWeights: number[] = [];
      const nextLifts: number[] = [];

      for (let i = 0; i < chars.length; i += 1) {
        const el = charRefs.current[i];
        if (!el || chars[i] === " ") {
          nextWeights.push(baseWeight);
          nextLifts.push(0);
          continue;
        }

        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const dist = pointerX - centerX;
        const influence = Math.exp(-(dist * dist) / twoSigmaSq);

        const weight = Math.round(
          baseWeight + (hoverWeight - baseWeight) * influence
        );
        nextWeights.push(weight);
        nextLifts.push(Number((-1.5 * influence).toFixed(2)));
      }

      setWeights(nextWeights);
      setLifts(nextLifts);
    },
    [baseWeight, chars, hoverWeight, radius]
  );

  const handlePointerLeave = useCallback(() => {
    setWeights(null);
    setLifts(null);
  }, []);

  return (
    <span
      ref={containerRef}
      aria-label={text}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "inline-flex items-baseline select-none [font-optical-sizing:auto]",
        className
      )}
    >
      {chars.map((char, idx) => {
        if (char === " ") {
          return (
            <span
              key={`space-${idx}`}
              ref={(el) => {
                charRefs.current[idx] = el;
              }}
              aria-hidden="true"
              className="inline-block w-[0.28em]"
            >
              &nbsp;
            </span>
          );
        }

        const weight = weights ? weights[idx] : baseWeight;
        const lift = lifts ? lifts[idx] : 0;

        return (
          <span
            key={`${char}-${idx}`}
            ref={(el) => {
              charRefs.current[idx] = el;
            }}
            aria-hidden="true"
            className="relative inline-block"
          >
            {/* Invisible max-weight ghost prevents horizontal layout shift */}
            <span
              className="invisible block"
              style={{
                fontWeight: Math.max(baseWeight, hoverWeight),
                fontVariationSettings: `"wght" ${Math.max(baseWeight, hoverWeight)}`,
              }}
            >
              {char}
            </span>

            {/* Animated kinetic glyph */}
            <span
              className="absolute inset-0 flex items-baseline justify-center will-change-transform"
              style={{
                fontWeight: weight,
                fontVariationSettings: `"wght" ${weight}`,
                transform: `translate3d(0, ${lift}px, 0)`,
                transition:
                  "font-variation-settings 220ms cubic-bezier(0.22, 1, 0.36, 1), font-weight 220ms cubic-bezier(0.22, 1, 0.36, 1), transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {char}
            </span>
          </span>
        );
      })}
    </span>
  );
}
