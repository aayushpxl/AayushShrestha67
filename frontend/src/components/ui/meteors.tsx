import React, { useMemo } from "react";
import { cn } from "@/lib/utils";

interface MeteorsProps {
  number?: number;
  minDelay?: number;
  maxDelay?: number;
  minDuration?: number;
  maxDuration?: number;
  angle?: number;
  className?: string;
}

function seededUnit(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function Meteors({
  number = 20,
  minDelay = 0.2,
  maxDelay = 4.5,
  minDuration = 3,
  maxDuration = 9,
  angle = 215,
  className,
}: MeteorsProps) {
  const meteorStyles = useMemo<React.CSSProperties[]>(() => {
    return Array.from({ length: number }, (_, idx) => {
      const r1 = seededUnit(idx + 1);
      const r2 = seededUnit((idx + 1) * 3.7);
      const r3 = seededUnit((idx + 1) * 7.3);

      // Spread evenly across the full width (including slight left lead-in for diagonal entry)
      const spreadStep = 110 / Math.max(number, 1);
      const leftPercent = -12 + idx * spreadStep + (r1 - 0.5) * spreadStep * 0.85;
      const delay = minDelay + r2 * (maxDelay - minDelay);
      const duration = minDuration + r3 * (maxDuration - minDuration);

      return {
        "--angle": `${angle}deg`,
        top: "-6%",
        left: `${leftPercent.toFixed(2)}%`,
        animationDelay: `${delay.toFixed(2)}s`,
        animationDuration: `${duration.toFixed(2)}s`,
      } as React.CSSProperties;
    });
  }, [number, minDelay, maxDelay, minDuration, maxDuration, angle]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {meteorStyles.map((style, idx) => (
        <span
          key={idx}
          style={style}
          className={cn(
            "animate-meteor pointer-events-none absolute size-0.5 rounded-full bg-zinc-500 opacity-0 shadow-[0_0_0_1px_rgba(9,9,11,0.12)]",
            className
          )}
        >
          {/* Meteor Tail */}
          <div className="pointer-events-none absolute top-1/2 left-0 -z-10 h-px w-[58px] -translate-y-1/2 bg-gradient-to-r from-zinc-500/80 via-zinc-400/35 to-transparent" />
        </span>
      ))}
    </div>
  );
}
