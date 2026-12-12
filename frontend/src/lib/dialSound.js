// Soft, crisp iOS picker-wheel style rotary tick synthesized via Web Audio API.
// Pure damped sine micro-impulses (zero harsh noise), ultra-short (~8ms), subtle & tactile.

let sharedAudioCtx = null;
let lastClickTimestamp = 0;

const MIN_CLICK_GAP_MS = 32;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioCtx) {
    try {
      sharedAudioCtx = new AudioCtx();
    } catch {
      return null;
    }
  }
  return sharedAudioCtx;
}

/**
 * Call inside a user gesture (pointerdown / touchstart / click) so mobile
 * browsers (especially iOS Safari) unlock Web Audio before the first drag tick.
 */
export function unlockDialAudio() {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const silent = ctx.createBuffer(1, 1, ctx.sampleRate);
    const src = ctx.createBufferSource();
    src.buffer = silent;
    src.connect(ctx.destination);
    src.start(0);
  } catch {
    // Ignore audio unlock errors
  }
}

/**
 * Plays a refined, ultra-short iPhone picker-wheel style tick.
 * @param {number} intensity Normalized spin intensity (0..1)
 */
export function playDialClick(intensity = 0.5) {
  const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (nowMs - lastClickTimestamp < MIN_CLICK_GAP_MS) return;
  lastClickTimestamp = nowMs;

  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const clamped = Math.max(0.15, Math.min(1, intensity));
    const microShift = 0.985 + Math.random() * 0.03;

    // Gentle low-pass master bus keeps every tick warm and eliminates harshness
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1950 + clamped * 450, now);
    filter.Q.setValueAtTime(0.7, now);
    filter.connect(ctx.destination);

    // 1. Crisp, rounded glass/wood "tick" transient (pure sine drop, ~6ms)
    const tickOsc = ctx.createOscillator();
    tickOsc.type = 'sine';
    tickOsc.frequency.setValueAtTime((1320 + clamped * 180) * microShift, now);
    tickOsc.frequency.exponentialRampToValueAtTime(520 * microShift, now + 0.006);

    const tickGain = ctx.createGain();
    const tickPeak = 0.085 + clamped * 0.045;
    tickGain.gain.setValueAtTime(0.0001, now);
    tickGain.gain.linearRampToValueAtTime(tickPeak, now + 0.0008);
    tickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.0075);

    tickOsc.connect(tickGain);
    tickGain.connect(filter);
    tickOsc.start(now);
    tickOsc.stop(now + 0.009);

    // 2. Subtle warm low-mid body ("tock" weight, ~8ms)
    const bodyOsc = ctx.createOscillator();
    bodyOsc.type = 'sine';
    bodyOsc.frequency.setValueAtTime(340 * microShift, now);
    bodyOsc.frequency.exponentialRampToValueAtTime(145 * microShift, now + 0.008);

    const bodyGain = ctx.createGain();
    const bodyPeak = 0.055 + clamped * 0.03;
    bodyGain.gain.setValueAtTime(0.0001, now);
    bodyGain.gain.linearRampToValueAtTime(bodyPeak, now + 0.001);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.0095);

    bodyOsc.connect(bodyGain);
    bodyGain.connect(filter);
    bodyOsc.start(now);
    bodyOsc.stop(now + 0.011);

    // Subtle haptic micro-tick on supported Android browsers
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(4);
    }
  } catch {
    // Ignore playback errors cleanly
  }
}
