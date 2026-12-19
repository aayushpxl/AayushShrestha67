import { useEffect, useRef } from 'react';
import './AsciiKoiPond.css';

// Reference: https://github.com/pursurer/ascii-koi (MIT License)
// Deep slate-green lake pond with pixel-mosaic ASCII koi,
// two-lobed swallowtail caudal fins, directional ASCII fin rays, and smooth S-wave swimming.

const TILE = 7; // Mosaic cell pitch (5.8px tile + 1.2px hairline lake gap)
const BODY_END_NODE = 10; // Spine nodes 0..10 form the body; 10..15 form the forked tail
const SPINE_NODES = 16;

// Koi varieties covering orange, red, black, cream, and golden yellow
const KOI_PALETTES = {
  redCream: {
    base: '#ebe6dc',
    shade: '#ccc5b9',
    patchA: '#d9412b',
    patchB: '#231f20',
    finRgb: '214, 226, 228',
    eye: '#14181b',
  },
  orangeSanke: {
    base: '#ebe6dc',
    shade: '#cbc4b7',
    patchA: '#e05b24',
    patchB: '#181c20',
    finRgb: '220, 224, 220',
    eye: '#111518',
  },
  goldenCream: {
    base: '#ebe6dc',
    shade: '#cec7b9',
    patchA: '#dea11f',
    patchB: '#b47c10',
    finRgb: '228, 224, 206',
    eye: '#14181b',
  },
  yamabukiGold: {
    base: '#facc15',
    shade: '#d4960a',
    patchA: '#fef3c7',
    patchB: '#9a6108',
    finRgb: '245, 232, 165',
    eye: '#14181b',
  },
  blackHiUtsuri: {
    base: '#22262a',
    shade: '#14181b',
    patchA: '#e85e26',
    patchB: '#ebe6dc',
    finRgb: '164, 186, 192',
    eye: '#fde68a',
  },
  tanchoCream: {
    base: '#efeae0',
    shade: '#cfc8bc',
    patchA: '#dc3826',
    patchB: '#dc3826',
    finRgb: '218, 228, 232',
    eye: '#14181b',
  },
};

const KOI_SPECS = [
  // Deep submerged swimmers
  { variety: 'goldenCream', pattern: 'bicolor', scale: 0.96, speed: 15, depth: 'deep' },
  { variety: 'redCream', pattern: 'kohaku', scale: 0.9, speed: 14, depth: 'deep' },
  { variety: 'blackHiUtsuri', pattern: 'sanke', scale: 0.94, speed: 16, depth: 'deep' },
  // Crisp surface koi
  { variety: 'redCream', pattern: 'kohaku', scale: 1.08, speed: 23, depth: 'surface' },
  { variety: 'orangeSanke', pattern: 'sanke', scale: 1.1, speed: 21, depth: 'surface' },
  { variety: 'goldenCream', pattern: 'bicolor', scale: 1.04, speed: 19, depth: 'surface' },
  { variety: 'blackHiUtsuri', pattern: 'sanke', scale: 0.98, speed: 24, depth: 'surface' },
  { variety: 'yamabukiGold', pattern: 'kohaku', scale: 0.92, speed: 22, depth: 'surface' },
  { variety: 'tanchoCream', pattern: 'tancho', scale: 0.96, speed: 20, depth: 'surface' },
  { variety: 'orangeSanke', pattern: 'kohaku', scale: 0.88, speed: 25, depth: 'surface' },
];

function deterministicHash(col, row, seed) {
  let n = Math.imul(col + seed * 37, 374761393) ^ Math.imul(row + seed * 91, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function wrapAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function directionalStroke(angle) {
  const norm = ((angle % Math.PI) + Math.PI) % Math.PI;
  if (norm < Math.PI * 0.16 || norm > Math.PI * 0.84) return '-';
  if (norm < Math.PI * 0.36) return '\\';
  if (norm < Math.PI * 0.64) return '|';
  return '/';
}

function createWaterFlecks(width, height) {
  const count = Math.max(48, Math.floor((width * height) / 6800));
  const glyphs = ['~', '-', '.', "'", '`'];
  return Array.from({ length: count }, (_, i) => ({
    x: deterministicHash(i, 3, 71) * width,
    y: deterministicHash(i, 9, 43) * height,
    vx: 4 + deterministicHash(i, 5, 17) * 5.5,
    glyph: glyphs[i % glyphs.length],
    alpha: 0.08 + deterministicHash(i, 11, 29) * 0.1,
  }));
}

function createKoi(spec, idx, width, height) {
  const angle = ((idx / KOI_SPECS.length) * Math.PI * 2) + (idx % 2 === 0 ? 0.44 : -0.34);
  const segLen = 10.6 * spec.scale;

  const x = ((idx + 0.5) / KOI_SPECS.length) * width;
  const band = idx % 3;
  const y =
    band === 0
      ? height * (0.15 + (idx % 2) * 0.09)
      : band === 1
        ? height * (0.78 + (idx % 2) * 0.09)
        : height * (0.36 + (idx % 2) * 0.25);

  const nodes = Array.from({ length: SPINE_NODES }, (_, i) => ({
    x: x - Math.cos(angle) * segLen * i,
    y: y - Math.sin(angle) * segLen * i,
  }));

  return {
    ...spec,
    seed: idx + 19,
    angle,
    targetAngle: angle,
    turnTimer: 1.4 + (idx % 5) * 0.9,
    swimPhase: idx * 1.37,
    segLen,
    nodes,
  };
}

function stepKoi(fish, dt, width, height) {
  fish.turnTimer -= dt;
  if (fish.turnTimer <= 0) {
    const curve = (Math.sin(fish.swimPhase * 0.62 + fish.seed) + Math.cos(fish.seed * 1.8)) * 0.36;
    fish.targetAngle = fish.angle + curve;
    fish.turnTimer = 2.4 + ((fish.seed * 7) % 6) * 0.55;
  }

  const padY = 52;
  if (fish.nodes[0].y < padY) {
    fish.targetAngle = Math.cos(fish.angle) >= 0 ? 0.44 : Math.PI - 0.44;
  } else if (fish.nodes[0].y > height - padY) {
    fish.targetAngle = Math.cos(fish.angle) >= 0 ? -0.44 : -Math.PI + 0.44;
  }

  const diff = wrapAngle(fish.targetAngle - fish.angle);
  fish.angle += diff * Math.min(1, dt * 1.15);
  fish.swimPhase += dt * (2.6 + fish.speed * 0.042);

  const head = fish.nodes[0];
  head.x += Math.cos(fish.angle) * fish.speed * dt;
  head.y += Math.sin(fish.angle) * fish.speed * dt;

  const wrapBuffer = fish.segLen * SPINE_NODES + 60;
  let shiftX = 0;
  if (head.x > width + wrapBuffer) shiftX = -(width + wrapBuffer * 2);
  else if (head.x < -wrapBuffer) shiftX = width + wrapBuffer * 2;

  if (shiftX !== 0) {
    for (let i = 0; i < SPINE_NODES; i += 1) {
      fish.nodes[i].x += shiftX;
    }
  }

  // Non-accumulating S-wave spine solver for silky swimming motion
  const waveAt = (idx) => {
    const tf = idx / (SPINE_NODES - 1);
    return Math.sin(fish.swimPhase - idx * 0.44) * (0.035 + tf * 0.24);
  };

  for (let i = 1; i < SPINE_NODES; i += 1) {
    const prev = fish.nodes[i - 1];
    const curr = fish.nodes[i];
    const backAnchor =
      i === 1
        ? fish.angle + Math.PI
        : Math.atan2(prev.y - fish.nodes[i - 2].y, prev.x - fish.nodes[i - 2].x);

    const idealAngle = backAnchor + (waveAt(i) - waveAt(i - 1));
    const currentAngle = Math.atan2(curr.y - prev.y, curr.x - prev.x);
    let nextAngle = currentAngle + wrapAngle(idealAngle - currentAngle) * Math.min(1, dt * 8.5);

    const maxBend = i <= BODY_END_NODE ? 0.17 : 0.13;
    const rel = wrapAngle(nextAngle - backAnchor);
    if (Math.abs(rel) > maxBend) {
      nextAngle = backAnchor + Math.sign(rel) * maxBend;
    }

    curr.x = prev.x + Math.cos(nextAngle) * fish.segLen;
    curr.y = prev.y + Math.sin(nextAngle) * fish.segLen;
  }
}

// Body profile spans nodes 0..BODY_END_NODE (tBody in [0..1])
function koiBodyWidth(tBody, scale) {
  if (tBody < 0 || tBody > 1) return 0;
  // Rounded snout (~12.5*scale) -> broad shoulders (~23.5*scale) -> sleek 1-tile wrist (~5.5*scale)
  if (tBody < 0.26) {
    return (12.5 + 11.0 * Math.sin((tBody / 0.26) * (Math.PI * 0.5))) * scale;
  }
  const u = (tBody - 0.26) / 0.74;
  return (5.5 + 18.0 * Math.pow(1 - u, 1.35)) * scale;
}

function pickKoiTileColor(palette, pattern, tBody, sideRatio, hVal) {
  if (pattern === 'tancho') {
    if (tBody > 0.05 && tBody < 0.24 && Math.abs(sideRatio) < 0.5) {
      return palette.patchA;
    }
    return Math.abs(sideRatio) > 0.76 ? palette.shade : palette.base;
  }

  if (pattern === 'kohaku') {
    const wave = Math.sin(tBody * 8.4 + sideRatio * 1.2);
    if (wave > 0.08) return palette.patchA;
    return Math.abs(sideRatio) > 0.78 ? palette.shade : palette.base;
  }

  if (pattern === 'sanke') {
    const primaryPatch = Math.sin(tBody * 7.8 + sideRatio * 1.25);
    const darkSpot = Math.cos(tBody * 14.0 - sideRatio * 2.2 + hVal * 0.3);
    if (darkSpot > 0.64 && tBody > 0.16 && tBody < 0.85) return palette.patchB;
    if (primaryPatch > 0.04) return palette.patchA;
    return Math.abs(sideRatio) > 0.78 ? palette.shade : palette.base;
  }

  if ((sideRatio > -0.15 && tBody > 0.14 && tBody < 0.82) || (tBody < 0.22 && Math.abs(sideRatio) < 0.55)) {
    return palette.patchA;
  }
  return Math.abs(sideRatio) > 0.78 ? palette.shade : palette.base;
}

function drawLakeBackdrop(ctx, width, height, flecks) {
  const grad = ctx.createRadialGradient(
    width * 0.5,
    height * 0.45,
    Math.min(width, height) * 0.12,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.85
  );
  grad.addColorStop(0, '#10272d');
  grad.addColorStop(1, '#0b1a1f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < flecks.length; i += 1) {
    const f = flecks[i];
    ctx.fillStyle = `rgba(148, 197, 200, ${f.alpha.toFixed(2)})`;
    ctx.fillText(f.glyph, f.x, f.y);
  }
}

function closestOnChain(px, py, nodes, startIdx, endIdx) {
  let bestDistSq = Infinity;
  let bestT = 0;
  let bestSide = 0;
  let bestVx = 1;
  let bestVy = 0;
  let bestProj = 0;
  let bestSeg = startIdx;

  const totalSegs = Math.max(1, endIdx - startIdx);
  for (let i = startIdx; i < endIdx; i += 1) {
    const a = nodes[i];
    const b = nodes[i + 1];
    const vx = b.x - a.x;
    const vy = b.y - a.y;
    const lenSq = vx * vx + vy * vy || 1;
    const rawProj = ((px - a.x) * vx + (py - a.y) * vy) / lenSq;
    const proj = Math.max(0, Math.min(1, rawProj));
    const cx = a.x + vx * proj;
    const cy = a.y + vy * proj;
    const dx = px - cx;
    const dy = py - cy;
    const dSq = dx * dx + dy * dy;
    if (dSq < bestDistSq) {
      bestDistSq = dSq;
      bestT = (i - startIdx + proj) / totalSegs;
      bestVx = vx;
      bestVy = vy;
      bestSide = vx * dy - vy * dx >= 0 ? 1 : -1;
      bestProj = rawProj;
      bestSeg = i;
    }
  }

  return {
    dist: Math.sqrt(bestDistSq),
    t: bestT,
    side: bestSide,
    vx: bestVx,
    vy: bestVy,
    rawProj: bestProj,
    segIdx: bestSeg,
  };
}

function renderMosaicKoi(ctx, fish, width, height) {
  const nodes = fish.nodes;
  const palette = KOI_PALETTES[fish.variety] || KOI_PALETTES.redCream;
  const isDeep = fish.depth === 'deep';

  let minX = width;
  let maxX = 0;
  let minY = height;
  let maxY = 0;
  for (let i = 0; i < SPINE_NODES; i += 1) {
    const n = nodes[i];
    if (n.x < minX) minX = n.x;
    if (n.x > maxX) maxX = n.x;
    if (n.y < minY) minY = n.y;
    if (n.y > maxY) maxY = n.y;
  }

  const pad = 54 * fish.scale;
  minX = Math.max(0, minX - pad);
  maxX = Math.min(width, maxX + pad);
  minY = Math.max(0, minY - pad);
  maxY = Math.min(height, maxY + pad);
  if (minX >= maxX || minY >= maxY) return;

  const colStart = Math.floor(minX / TILE);
  const colEnd = Math.ceil(maxX / TILE);
  const rowStart = Math.floor(minY / TILE);
  const rowEnd = Math.ceil(maxY / TILE);

  const head = nodes[0];
  const neck = nodes[1];
  const hx0 = head.x - neck.x;
  const hy0 = head.y - neck.y;
  const hLen = Math.hypot(hx0, hy0) || 1;
  const hx = hx0 / hLen;
  const hy = hy0 / hLen;
  const nx = -hy;
  const ny = hx;

  // Exact single-tile eyes near the front sides of the head
  const eyeFwd = 2.5 * fish.scale;
  const eyeLat = 12 * fish.scale;
  const leftEyeCol = Math.floor((head.x + hx * eyeFwd + nx * eyeLat) / TILE);
  const leftEyeRow = Math.floor((head.y + hy * eyeFwd + ny * eyeLat) / TILE);
  const rightEyeCol = Math.floor((head.x + hx * eyeFwd - nx * eyeLat) / TILE);
  const rightEyeRow = Math.floor((head.y + hy * eyeFwd - ny * eyeLat) / TILE);

  const tailLastSeg = SPINE_NODES - 2;

  ctx.save();
  if (isDeep) {
    ctx.globalAlpha = 0.28;
  }

  // 1. Cast bottom-right pond shadow beneath surface koi
  if (!isDeep) {
    ctx.fillStyle = 'rgba(4, 10, 13, 0.54)';
    for (let row = rowStart; row <= rowEnd; row += 1) {
      const py = row * TILE + TILE * 0.5 - 9;
      for (let col = colStart; col <= colEnd; col += 1) {
        const px = col * TILE + TILE * 0.5 - 8;
        const bodyHit = closestOnChain(px, py, nodes, 0, BODY_END_NODE);
        if (bodyHit.segIdx === BODY_END_NODE - 1 && bodyHit.rawProj > 1.0) continue;
        const bw = koiBodyWidth(bodyHit.t, fish.scale) * 0.94;
        if (bw > 0 && bodyHit.dist <= bw) {
          ctx.fillRect(col * TILE + 0.5, row * TILE + 0.5, TILE - 1.2, TILE - 1.2);
        }
      }
    }
  }

  // 2. Mosaic body (nodes 0..10), swept pectoral fins, and exact swallowtail forked caudal fin (nodes 10..15)
  for (let row = rowStart; row <= rowEnd; row += 1) {
    const py = row * TILE + TILE * 0.5;
    for (let col = colStart; col <= colEnd; col += 1) {
      const px = col * TILE + TILE * 0.5;
      const hVal = deterministicHash(col, row, fish.seed);

      const bodyHit = closestOnChain(px, py, nodes, 0, BODY_END_NODE);
      const bodyCutOff = bodyHit.segIdx === BODY_END_NODE - 1 && bodyHit.rawProj > 1.0;
      const bodyW = bodyCutOff ? 0 : koiBodyWidth(bodyHit.t, fish.scale);
      const isBody = bodyW > 0 && bodyHit.dist <= bodyW;

      if (isBody) {
        const sideRatio = (bodyHit.dist / Math.max(1, bodyW)) * bodyHit.side;
        const isEye =
          !isDeep &&
          ((col === leftEyeCol && row === leftEyeRow) ||
            (col === rightEyeCol && row === rightEyeRow));

        if (isEye) {
          ctx.fillStyle = palette.eye;
          ctx.fillRect(col * TILE + 0.5, row * TILE + 0.5, TILE - 1.2, TILE - 1.2);
          ctx.fillStyle = '#fff4df';
          ctx.fillText('o', px, py);
          continue;
        }

        const tileColor = pickKoiTileColor(palette, fish.pattern, bodyHit.t, sideRatio, hVal);
        ctx.fillStyle = tileColor;
        ctx.fillRect(col * TILE + 0.5, row * TILE + 0.5, TILE - 1.2, TILE - 1.2);

        if (!isDeep && hVal > 0.82) {
          ctx.fillStyle = 'rgba(12, 18, 20, 0.26)';
          ctx.fillText(hVal > 0.91 ? '*' : '+', px, py);
        }
        continue;
      }

      // Swept pectoral side fins near shoulders (tBody in 0.28..0.64)
      if (!bodyCutOff && bodyHit.t > 0.28 && bodyHit.t < 0.64) {
        const u = (bodyHit.t - 0.28) / 0.36;
        const finReach = bodyW + 19.0 * fish.scale * Math.sin(u * Math.PI) * (0.45 + u * 0.72);
        if (bodyHit.dist > bodyW && bodyHit.dist <= finReach) {
          const segAngle = Math.atan2(bodyHit.vy, bodyHit.vx);
          const rayAngle = segAngle + bodyHit.side * 0.68;
          ctx.fillStyle = `rgba(${palette.finRgb}, 0.44)`;
          ctx.fillText(directionalStroke(rayAngle), px, py);
          continue;
        }
      }

      // Delicate snout barbels protruding shortly from front corners
      if (!isDeep) {
        const ahead = (px - head.x) * hx + (py - head.y) * hy;
        const lat = Math.abs((px - head.x) * nx + (py - head.y) * ny);
        const isBarbel =
          ahead > 9 * fish.scale &&
          ahead < 24 * fish.scale &&
          lat > 6 * fish.scale &&
          lat < 17 * fish.scale &&
          Math.abs(lat - (4.5 * fish.scale + ahead * 0.42)) < 3.6 * fish.scale;

        if (isBarbel) {
          ctx.fillStyle = `rgba(${palette.finRgb}, 0.46)`;
          ctx.fillText(directionalStroke(Math.atan2(hy, hx) + 0.45), px, py);
          continue;
        }
      }

      // Two-lobed swallowtail caudal fin (nodes 10..15):
      // Each lobe sweeps backward & outward into a sharp pointed tip, leaving a deep center V-notch.
      const tailHit = closestOnChain(px, py, nodes, BODY_END_NODE, SPINE_NODES - 1);
      const pastTailTip = tailHit.segIdx === tailLastSeg && tailHit.rawProj > 1.05;
      const beforeTailBase = tailHit.segIdx === BODY_END_NODE && tailHit.rawProj < -0.05;
      if (!pastTailTip && !beforeTailBase) {
        const u = Math.max(0, Math.min(1, tailHit.t));
        const lobeCenter = (2.0 + 27.0 * Math.pow(u, 0.92)) * fish.scale;
        const lobeHalfW = (5.2 * (1 - u) + 8.5 * Math.sin(Math.pow(u, 0.72) * Math.PI)) * fish.scale;

        if (Math.abs(tailHit.dist - lobeCenter) <= lobeHalfW) {
          const tailAngle = Math.atan2(tailHit.vy, tailHit.vx);
          const rayAngle = tailAngle + tailHit.side * 0.4;
          const alpha = 0.56 - u * 0.22;
          ctx.fillStyle = `rgba(${palette.finRgb}, ${alpha.toFixed(2)})`;
          ctx.fillText(directionalStroke(rayAngle), px, py);
        }
      }
    }
  }

  ctx.restore();
}

function renderRipples(ctx, ripples) {
  for (let i = 0; i < ripples.length; i += 1) {
    const rip = ripples[i];
    const progress = rip.age / rip.maxAge;
    const radius = 10 + progress * 44;
    const alpha = Math.max(0, (1 - progress) * 0.36);
    ctx.fillStyle = `rgba(226, 240, 242, ${alpha.toFixed(3)})`;
    const points = 16;
    for (let s = 0; s < points; s += 1) {
      const ang = (s / points) * Math.PI * 2 + progress * 1.2;
      const rx = Math.round((rip.x + Math.cos(ang) * radius) / TILE) * TILE + TILE * 0.5;
      const ry = Math.round((rip.y + Math.sin(ang) * radius) / TILE) * TILE + TILE * 0.5;
      ctx.fillText(s % 2 === 0 ? '~' : '.', rx, ry);
    }
  }
}

/**
 * Full-bleed Canvas deep lake pond with crisp pixel-mosaic ASCII koi.
 */
export default function AsciiKoiPond({ ripplePulse = 0 }) {
  const canvasRef = useRef(null);
  const ripplesRef = useRef([]);
  const lastRippleRef = useRef(0);
  const sizeRef = useRef({ width: 0, height: 0 });

  useEffect(() => {
    if (!ripplePulse) return;
    const { width, height } = sizeRef.current;
    if (!width || !height) return;
    ripplesRef.current.push({
      x: width * 0.5,
      y: height * 0.5,
      age: 0,
      maxAge: 1.15,
    });
  }, [ripplePulse]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;
    let isVisible = true;
    let rafId = null;
    let lastTime = performance.now();
    let viewW = 0;
    let viewH = 0;
    let fishes = [];
    let flecks = [];

    const configureContext = () => {
      ctx.font = '600 8px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
    };

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      viewW = Math.max(320, Math.floor(rect.width));
      viewH = Math.max(240, Math.floor(rect.height));
      sizeRef.current = { width: viewW, height: viewH };

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(viewW * dpr);
      canvas.height = Math.floor(viewH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      configureContext();

      flecks = createWaterFlecks(viewW, viewH);

      if (fishes.length === 0) {
        const subset =
          viewW < 640
            ? KOI_SPECS.filter((_, idx) => idx >= 3 && idx < 8)
            : KOI_SPECS;
        fishes = subset.map((spec, idx) => createKoi(spec, idx, viewW, viewH));
      }
    };

    const drawFrame = () => {
      if (!viewW || !viewH) return;
      drawLakeBackdrop(ctx, viewW, viewH, flecks);

      for (let i = 0; i < fishes.length; i += 1) {
        if (fishes[i].depth === 'deep') {
          renderMosaicKoi(ctx, fishes[i], viewW, viewH);
        }
      }
      for (let i = 0; i < fishes.length; i += 1) {
        if (fishes[i].depth !== 'deep') {
          renderMosaicKoi(ctx, fishes[i], viewW, viewH);
        }
      }

      if (ripplesRef.current.length > 0) {
        renderRipples(ctx, ripplesRef.current);
      }
    };

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      for (let i = 0; i < flecks.length; i += 1) {
        flecks[i].x += flecks[i].vx * dt;
        if (flecks[i].x > viewW + 10) flecks[i].x = -10;
      }

      for (let i = 0; i < fishes.length; i += 1) {
        stepKoi(fishes[i], dt, viewW, viewH);
      }

      if (ripplesRef.current.length > 0) {
        ripplesRef.current = ripplesRef.current
          .map((rip) => ({ ...rip, age: rip.age + dt }))
          .filter((rip) => rip.age < rip.maxAge);
      }

      drawFrame();

      if (!prefersReducedMotion && isVisible && document.visibilityState === 'visible') {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (prefersReducedMotion || !isVisible || document.visibilityState !== 'visible') {
        drawFrame();
        return;
      }
      if (rafId === null) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    resizeCanvas();
    drawFrame();

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
      drawFrame();
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(canvas);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') startLoop();
      else stopLoop();
    };

    const handleMotionChange = (e) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        stopLoop();
        drawFrame();
      } else {
        startLoop();
      }
    };

    const parentEl = canvas.parentElement;
    const handlePointerMove = (e) => {
      if (prefersReducedMotion || !parentEl) return;
      const now = performance.now();
      if (now - lastRippleRef.current < 150) return;
      lastRippleRef.current = now;
      const rect = parentEl.getBoundingClientRect();
      ripplesRef.current.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        age: 0,
        maxAge: 0.95,
      });
      if (ripplesRef.current.length > 7) ripplesRef.current.shift();
    };

    document.addEventListener('visibilitychange', handleVisibility);
    motionQuery.addEventListener('change', handleMotionChange);
    parentEl?.addEventListener('pointermove', handlePointerMove, { passive: true });
    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      motionQuery.removeEventListener('change', handleMotionChange);
      parentEl?.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="ascii-koi-pond-canvas"
      aria-hidden="true"
    />
  );
}
