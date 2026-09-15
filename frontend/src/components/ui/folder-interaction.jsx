import { motion, useReducedMotion } from "motion/react";
import { useState, useId } from "react";

// ─── Tinted glass color palettes ──────────────────────────────────────────
// Each palette drives: body bg, body inset glow, flap gradient top/bottom,
// flap stroke gradient, page tint.
const COLOR_PALETTES = {
  blue: {
    bodyBg: "#0f1628",
    bodyGlow: "rgba(40, 80, 160, 0.35)",
    flapTop: "#1a2a50",
    flapBot: "#0d1a38",
    strokeTop: "rgba(80,130,230,0.08)",
    strokeBot: "rgba(20, 40, 100, 0.35)",
    pageTint: ["#dde4f5", "#c8d3ef"],
    lineTint: "#b0bde8",
  },
  orange: {
    bodyBg: "#1e1208",
    bodyGlow: "rgba(180, 90, 20, 0.35)",
    flapTop: "#3a200a",
    flapBot: "#251406",
    strokeTop: "rgba(220,120,40,0.08)",
    strokeBot: "rgba(100,50,10,0.35)",
    pageTint: ["#f5e8d5", "#eedcc2"],
    lineTint: "#e8c898",
  },
  violet: {
    bodyBg: "#130d20",
    bodyGlow: "rgba(100, 40, 180, 0.35)",
    flapTop: "#251040",
    flapBot: "#160b28",
    strokeTop: "rgba(150,80,240,0.08)",
    strokeBot: "rgba(60,20,120,0.35)",
    pageTint: ["#e8ddf5", "#dcd0ef"],
    lineTint: "#c8b8e8",
  },
  green: {
    bodyBg: "#0a1810",
    bodyGlow: "rgba(20, 120, 60, 0.35)",
    flapTop: "#102a18",
    flapBot: "#091510",
    strokeTop: "rgba(40,180,90,0.08)",
    strokeBot: "rgba(10,60,25,0.35)",
    pageTint: ["#d5f0e0", "#c2e8d0"],
    lineTint: "#98d8b0",
  },
  red: {
    bodyBg: "#1e0a0a",
    bodyGlow: "rgba(160, 30, 30, 0.35)",
    flapTop: "#3a1010",
    flapBot: "#250808",
    strokeTop: "rgba(220,50,50,0.08)",
    strokeBot: "rgba(100,15,15,0.35)",
    pageTint: ["#f5d5d5", "#efc2c2"],
    lineTint: "#e89898",
  },
  indigo: {
    bodyBg: "#0d0f20",
    bodyGlow: "rgba(50, 50, 180, 0.35)",
    flapTop: "#181a3c",
    flapBot: "#0d0f28",
    strokeTop: "rgba(100,100,240,0.08)",
    strokeBot: "rgba(25,25,100,0.35)",
    pageTint: ["#dde0f5", "#cfd2ef"],
    lineTint: "#b0b5e8",
  },
};

// ─── Page document ─────────────────────────────────────────────────────────
function Page({ pageTint, lineTint }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: `linear-gradient(to bottom, ${pageTint[0]}, ${pageTint[1]})`,
        borderRadius: 12,
        boxShadow: "0 4px 16px rgba(0,0,0,0.22)",
        padding: "10px 12px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        gap: 6,
      }}
    >
      <div style={{ width: "100%", height: 5, background: lineTint, borderRadius: 9999 }} />
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} style={{ display: "flex", gap: 6 }}>
          <div style={{ flex: 1, height: 4, background: lineTint, borderRadius: 9999 }} />
          <div style={{ flex: 1, height: 4, background: lineTint, borderRadius: 9999 }} />
        </div>
      ))}
    </div>
  );
}

// ─── Page spring configs (preserved from original 21st.dev) ──────────────
const PAGE_CONFIGS = [
  {
    initial: { rotate: -3, x: -38, y: 2 },
    open: { rotate: -8, x: -70, y: -55 },
    transition: { type: "spring", bounce: 0.15, stiffness: 160, damping: 22 },
    zIndex: 10,
    shadow: "0 4px 12px rgba(0,0,0,0.28)",
  },
  {
    initial: { rotate: 0, x: 0, y: 0 },
    open: { rotate: 1, x: 2, y: -75 },
    transition: { type: "spring", duration: 0.55, bounce: 0.12, stiffness: 190, damping: 24 },
    zIndex: 20,
    shadow: "0 8px 20px rgba(0,0,0,0.3)",
  },
  {
    initial: { rotate: 3.5, x: 42, y: 1 },
    open: { rotate: 9, x: 75, y: -60 },
    transition: { type: "spring", duration: 0.58, bounce: 0.17, stiffness: 170, damping: 21 },
    zIndex: 10,
    shadow: "0 4px 12px rgba(0,0,0,0.28)",
  },
];

// ─── FolderInteraction ────────────────────────────────────────────────────
export function FolderInteraction({
  color = "blue",
  isOpen: controlledIsOpen,
  ariaLabel = "Folder",
  onClick,
}) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;
  const setIsOpen = setInternalIsOpen;

  const prefersReduced = useReducedMotion();
  const uid = useId().replace(/:/g, "");     // safe id string for SVG defs
  const palette = COLOR_PALETTES[color] ?? COLOR_PALETTES.blue;

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <motion.div
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setIsOpen(false)}
        onTouchEnd={() => setIsOpen((prev) => !prev)}
        onClick={onClick}
        tabIndex={0}
        role="button"
        aria-label={ariaLabel}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (onClick) {
              onClick(e);
            } else {
              setIsOpen((prev) => !prev);
            }
          }
        }}
        // Subtle hover lift — premium, not bouncy
        animate={prefersReduced ? {} : {
          y: isOpen ? -6 : 0,
          scale: isOpen ? 1.025 : 1,
        }}
        transition={{ type: "spring", stiffness: 220, damping: 28 }}
        style={{
          width: 280,
          height: 182,
          position: "relative",
          cursor: "pointer",
          outline: "none",
          // keyboard focus ring via CSS, not inline
        }}
        className="folder-interactive"
      >
        {/* ── Folder body ── */}
        <div
          style={{
            position: "relative",
            width: "87.5%",
            margin: "0 auto",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: palette.bodyBg,
            boxShadow: `0px 0px 15.7px 16px ${palette.bodyGlow} inset`,
            borderRadius: 10,
            transition: "box-shadow 0.3s ease",
          }}
        >
          {/* ── Three layered page documents ── */}
          {PAGE_CONFIGS.map((page, i) => (
            <motion.div
              key={i}
              animate={
                prefersReduced
                  ? { opacity: isOpen ? 1 : 0.85 }
                  : isOpen
                    ? page.open
                    : page.initial
              }
              transition={prefersReduced ? { duration: 0.25 } : page.transition}
              style={{
                position: "absolute",
                top: 8,
                width: 112,
                height: "fit-content",
                borderRadius: 12,
                zIndex: page.zIndex,
                boxShadow: page.shadow,
              }}
            >
              <Page pageTint={palette.pageTint} lineTint={palette.lineTint} />
            </motion.div>
          ))}
        </div>

        {/* ── Glass front flap ── */}
        <motion.div
          animate={prefersReduced ? {} : { rotateX: isOpen ? -40 : 0 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
          style={{
            position: "absolute",
            left: -1,
            right: -1,
            bottom: -1,
            zIndex: 20,
            height: 154,
            borderRadius: 24,
            transformOrigin: "bottom center",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            overflow: "visible",
          }}
        >
          <svg
            style={{ width: "100%", height: "100%", overflow: "visible" }}
            viewBox="0 0 235 121"
            fill="none"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <foreignObject x="-13" y="-13" width="262.4" height="148.4">
              <div
                xmlns="http://www.w3.org/1999/xhtml"
                style={{
                  backdropFilter: "blur(6.5px)",
                  WebkitBackdropFilter: "blur(6.5px)",
                  clipPath: `url(#clip_${uid})`,
                  height: "100%",
                  width: "100%",
                }}
              />
            </foreignObject>

            {/* The original 21st.dev SVG path — unchanged */}
            <path
              d="M104.615 0.350494L33.1297 0.838776C32.7542 0.841362 32.3825 0.881463 32.032 0.918854C31.6754 0.956907 31.3392 0.992086 31.0057 0.992096H31.0047C30.6871 0.99235 30.3673 0.962051 30.0272 0.929596C29.6927 0.897686 29.3384 0.863802 28.9803 0.866119L13.2693 0.967682H13.2527L13.2352 0.969635C13.1239 0.981406 13.0121 0.986674 12.9002 0.986237H9.91388C8.33299 0.958599 6.76052 1.22345 5.27423 1.76651H5.27325C4.33579 2.11246 3.48761 2.66213 2.7879 3.37393L2.49689 3.68839L2.492 3.69424C1.62667 4.73882 1.00023 5.96217 0.656067 7.27725C0.653324 7.28773 0.654065 7.29886 0.652161 7.30948C0.3098 8.62705 0.257231 10.0048 0.499817 11.3446L12.2147 114.399L12.2156 114.411L12.2176 114.423C12.6046 116.568 13.7287 118.508 15.3934 119.902C17.058 121.297 19.1572 122.056 21.3231 122.049V122.05H215.379C217.76 122.02 220.064 121.192 221.926 119.698V119.697C223.657 118.384 224.857 116.485 225.305 114.35L225.307 114.339L235.914 53.3798L235.968 53.1093L235.97 53.0985L235.971 53.0888C236.134 51.8978 236.044 50.685 235.705 49.5321C235.307 48.1665 234.63 46.9005 233.717 45.8144L233.383 45.4296C232.58 44.5553 231.614 43.8449 230.539 43.3398C229.311 42.7628 227.971 42.4685 226.616 42.4774H146.746C144.063 42.4705 141.423 41.8004 139.056 40.5263C136.691 39.252 134.671 37.4127 133.175 35.1689L113.548 5.05948L113.544 5.05362L113.539 5.04776C112.545 3.65165 111.238 2.51062 109.722 1.72061C108.266 0.886502 106.627 0.422235 104.952 0.365143V0.364166L104.633 0.350494H104.615Z"
              fill={`url(#fill_${uid})`}
              fillOpacity="0.3"
              stroke={`url(#stroke_${uid})`}
              strokeWidth="0.7"
            />

            <defs>
              {/* Unique clip path per instance so multiple folders don't collide */}
              <clipPath id={`clip_${uid}`} transform="translate(13 13)">
                <path d="M104.615 0.350494L33.1297 0.838776C32.7542 0.841362 32.3825 0.881463 32.032 0.918854C31.6754 0.956907 31.3392 0.992086 31.0057 0.992096H30.0272C29.6927 0.897686 29.3384 0.863802 28.9803 0.866119L13.2693 0.967682L13.2352 0.969635C13.1239 0.981406 13.0121 0.986674 12.9002 0.986237H9.91388C8.33299 0.958599 6.76052 1.22345 5.27423 1.76651C4.33579 2.11246 3.48761 2.66213 2.7879 3.37393L2.49689 3.68839C1.62667 4.73882 1.00023 5.96217 0.656067 7.27725C0.3098 8.62705 0.257231 10.0048 0.499817 11.3446L12.2147 114.399L12.2176 114.423C12.6046 116.568 13.7287 118.508 15.3934 119.902C17.058 121.297 19.1572 122.056 21.3231 122.049H215.379C217.76 122.02 220.064 121.192 221.926 119.698C223.657 118.384 224.857 116.485 225.305 114.35L225.307 114.339L235.914 53.3798L235.968 53.1093L235.971 53.0888C236.134 51.8978 236.044 50.685 235.705 49.5321C235.307 48.1665 234.63 46.9005 233.717 45.8144L233.383 45.4296C232.58 44.5553 231.614 43.8449 230.539 43.3398C229.311 42.7628 227.971 42.4685 226.616 42.4774H146.746C144.063 42.4705 141.423 41.8004 139.056 40.5263C136.691 39.252 134.671 37.4127 133.175 35.1689L113.548 5.05948L113.544 5.05362L113.539 5.04776C112.545 3.65165 111.238 2.51062 109.722 1.72061C108.266 0.886502 106.627 0.422235 104.952 0.365143L104.633 0.350494H104.615Z" />
              </clipPath>

              <linearGradient id={`fill_${uid}`} x1="114.7" y1="0.700104" x2="114.7" y2="121.7" gradientUnits="userSpaceOnUse">
                <stop stopColor={palette.flapTop} />
                <stop offset="1" stopColor={palette.flapBot} />
              </linearGradient>

              <linearGradient id={`stroke_${uid}`} x1="114.7" y1="0.700104" x2="114.7" y2="121.7" gradientUnits="userSpaceOnUse">
                <stop stopColor={palette.strokeTop} />
                <stop offset="1" stopColor={palette.strokeBot} />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default FolderInteraction;
