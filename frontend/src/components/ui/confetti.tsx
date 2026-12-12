import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import { cn } from "@/lib/utils";

export interface ConfettiOptions {
  particleCount?: number;
  angle?: number;
  spread?: number;
  startVelocity?: number;
  decay?: number;
  gravity?: number;
  ticks?: number;
  origin?: { x?: number; y?: number };
  colors?: string[];
  scalar?: number;
}

export type ConfettiRef = {
  fire: (options?: ConfettiOptions) => void;
};

interface ConfettiProps extends React.CanvasHTMLAttributes<HTMLCanvasElement> {
  options?: ConfettiOptions;
  manualstart?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  shape: "rect" | "circle";
  tilt: number;
  tiltAngle: number;
  tiltSpeed: number;
  wobble: number;
  wobbleSpeed: number;
  decay: number;
  gravity: number;
  tick: number;
  totalTicks: number;
}

const DEFAULT_COLORS = [
  "#8b5cf6", // lavender
  "#10b981", // emerald
  "#facc15", // yellow
  "#fb923c", // coral
  "#38bdf8", // sky
  "#09090b", // ink
];

const Confetti = forwardRef<ConfettiRef, ConfettiProps>(function Confetti(
  { options, manualstart = false, className, ...rest },
  ref
) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const startLoop = useCallback(() => {
    const tickFrame = () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        stopLoop();
        return;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        stopLoop();
        return;
      }

      const dpr = window.devicePixelRatio || 1;
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const alive: Particle[] = [];

      for (const p of particlesRef.current) {
        p.tick += 1;
        if (p.tick >= p.totalTicks) continue;

        p.x += p.vx + Math.cos(p.wobble) * 0.45;
        p.y += p.vy;
        p.vx *= p.decay;
        p.vy = p.vy * p.decay + p.gravity;
        p.wobble += p.wobbleSpeed;
        p.tiltAngle += p.tiltSpeed;
        p.tilt = Math.sin(p.tiltAngle) * p.size;

        // Skip if completely outside the canvas bounds
        if (p.y > height + 24 || p.x < -24 || p.x > width + 24) continue;

        const progress = p.tick / p.totalTicks;
        const alpha = progress > 0.65 ? Math.max(0, 1 - (progress - 0.65) / 0.35) : 1;

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;

        if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.tiltAngle);
          const w = p.size;
          const h = p.size * (0.45 + Math.abs(Math.cos(p.tiltAngle)) * 0.45);
          ctx.fillRect(-w / 2, -h / 2, w, h);
        }

        ctx.restore();
        alive.push(p);
      }

      particlesRef.current = alive;

      if (alive.length > 0) {
        rafRef.current = window.requestAnimationFrame(tickFrame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        stopLoop();
      }
    };

    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(tickFrame);
    }
  }, [stopLoop]);

  const fire = useCallback(
    (overrideOptions: ConfettiOptions = {}) => {
      if (
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const dpr = window.devicePixelRatio || 1;
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const merged = { ...options, ...overrideOptions };
      const count = merged.particleCount ?? 48;
      const angleDeg = merged.angle ?? 90;
      const spreadDeg = merged.spread ?? 65;
      const velocity = merged.startVelocity ?? 9.5;
      const decay = merged.decay ?? 0.92;
      const gravity = merged.gravity ?? 0.28;
      const totalTicks = merged.ticks ?? 95;
      const scalar = merged.scalar ?? 1;
      const colors = merged.colors ?? DEFAULT_COLORS;

      const originX = (merged.origin?.x ?? 0.5) * rect.width;
      const originY = (merged.origin?.y ?? 0.7) * rect.height;

      const baseRad = (-angleDeg * Math.PI) / 180;
      const spreadRad = (spreadDeg * Math.PI) / 180;

      for (let i = 0; i < count; i += 1) {
        const theta = baseRad + (Math.random() - 0.5) * spreadRad;
        const speed = velocity * (0.55 + Math.random() * 0.75);

        particlesRef.current.push({
          x: originX + (Math.random() - 0.5) * 14,
          y: originY + (Math.random() - 0.5) * 8,
          vx: Math.cos(theta) * speed,
          vy: Math.sin(theta) * speed,
          color: colors[i % colors.length],
          size: (5 + Math.random() * 4.5) * scalar,
          shape: Math.random() > 0.3 ? "rect" : "circle",
          tilt: 0,
          tiltAngle: Math.random() * Math.PI * 2,
          tiltSpeed: (Math.random() - 0.5) * 0.24,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: 0.08 + Math.random() * 0.08,
          decay,
          gravity,
          tick: 0,
          totalTicks: Math.round(totalTicks * (0.8 + Math.random() * 0.35)),
        });
      }

      startLoop();
    },
    [options, startLoop]
  );

  useImperativeHandle(ref, () => ({ fire }), [fire]);

  useEffect(() => {
    if (!manualstart) {
      fire();
    }
    return () => {
      stopLoop();
      particlesRef.current = [];
    };
  }, [fire, manualstart, stopLoop]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
      {...rest}
    />
  );
});

export { Confetti };
