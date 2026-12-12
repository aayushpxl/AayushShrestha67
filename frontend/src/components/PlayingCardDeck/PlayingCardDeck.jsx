import React, { useCallback, useEffect, useRef, useState } from 'react';
import './PlayingCardDeck.css';
import { playDialClick, unlockDialAudio } from '../../lib/dialSound';

// Custom curated artwork from src/Landingcard
import cardImg1 from '../../Landingcard/download (4).jpg';
import cardImg2 from '../../Landingcard/download (5).jpg';
import cardImg3 from '../../Landingcard/download (6).jpg';
import cardImg4 from '../../Landingcard/download (7).jpg';
import cardImg5 from '../../Landingcard/download (8).jpg';
import cardImg6 from '../../Landingcard/download (9).jpg';
import cardImg7 from '../../Landingcard/download (10).jpg';

const CARDS_7 = [
  {
    id: 1,
    index: -3,
    rank: '10',
    suit: '♠',
    color: 'black',
    title: 'Icons',
    img: cardImg1,
    rot: -16.5,
    x: -345,
    y: 38,
  },
  {
    id: 2,
    index: -2,
    rank: 'J',
    suit: '♦',
    color: 'red',
    title: 'Lover Boy',
    img: cardImg2,
    rot: -10,
    x: -230,
    y: 16,
  },
  {
    id: 3,
    index: -1,
    rank: 'Q',
    suit: '♣',
    color: 'black',
    title: 'The Archives',
    img: cardImg3,
    rot: -4.5,
    x: -115,
    y: 4,
  },
  {
    id: 4,
    index: 0,
    rank: '✦',
    suit: '★',
    color: 'gold',
    title: 'Sound of Speed',
    img: cardImg4,
    rot: 0,
    x: 0,
    y: 0,
  },
  {
    id: 5,
    index: 1,
    rank: 'Q',
    suit: '♦',
    color: 'red',
    title: 'Warp Grid',
    img: cardImg5,
    rot: 4.5,
    x: 115,
    y: 4,
  },
  {
    id: 6,
    index: 2,
    rank: 'J',
    suit: '♣',
    color: 'black',
    title: 'Cutting Mat',
    img: cardImg6,
    rot: 10,
    x: 230,
    y: 16,
  },
  {
    id: 7,
    index: 3,
    rank: '10',
    suit: '♥',
    color: 'red',
    title: 'The Knight',
    img: cardImg7,
    rot: 16.5,
    x: 345,
    y: 38,
  },
];

const TOTAL_CARDS = CARDS_7.length;
const CENTER_INDEX = 3; // Sound of Speed
const DIAL_RADIUS_PX = 340;
const DIAL_STEP_DEG = 12;
const DRAG_PX_PER_STEP = 74;
const DIAL_SNAP_DURATION_MS = 340;

function normalizeOffset(value) {
  return ((value % TOTAL_CARDS) + TOTAL_CARDS) % TOTAL_CARDS;
}

function getWrappedDelta(cardIdx, offset) {
  let rel = ((cardIdx - offset) % TOTAL_CARDS + TOTAL_CARDS) % TOTAL_CARDS;
  if (rel > TOTAL_CARDS / 2) {
    rel -= TOTAL_CARDS;
  }
  return rel;
}

export default function PlayingCardDeck() {
  const [isMobileDial, setIsMobileDial] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 768px)').matches : false
  );
  const [dialOffset, setDialOffset] = useState(CENTER_INDEX);
  const [isDragging, setIsDragging] = useState(false);
  const [spreadPhase, setSpreadPhase] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'stacked';
  });
  const [mobileSpreadProgress, setMobileSpreadProgress] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return 1;
    }
    return 0;
  });

  const dialOffsetRef = useRef(CENTER_INDEX);
  const lastDetentRef = useRef(CENTER_INDEX);
  const snapAnimRef = useRef(null);
  const mobileSpreadAnimRef = useRef(null);
  const dragRef = useRef(null);
  const justDraggedRef = useRef(false);

  const checkDetentClick = useCallback((nextOffset, speed = 0.5) => {
    const nextDetent = Math.round(nextOffset);
    if (nextDetent !== lastDetentRef.current) {
      lastDetentRef.current = nextDetent;
      playDialClick(speed);
    }
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const handleChange = (e) => {
      setIsMobileDial(e.matches);
    };
    mq.addEventListener?.('change', handleChange);
    return () => {
      mq.removeEventListener?.('change', handleChange);
    };
  }, []);

  const stopSnapAnimation = useCallback(() => {
    if (snapAnimRef.current) {
      window.cancelAnimationFrame(snapAnimRef.current);
      snapAnimRef.current = null;
    }
  }, []);

  const stopMobileSpreadAnimation = useCallback(() => {
    if (mobileSpreadAnimRef.current) {
      window.cancelAnimationFrame(mobileSpreadAnimRef.current);
      mobileSpreadAnimRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopSnapAnimation();
      stopMobileSpreadAnimation();
    };
  }, [stopSnapAnimation, stopMobileSpreadAnimation]);

  // Initial card-spread deal choreography on landing page load
  useEffect(() => {
    if (spreadPhase === 'done') return undefined;

    let raf1 = 0;
    let raf2 = 0;
    let finishTimer = 0;

    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setSpreadPhase('spreading');

        // Animate mobile rotary dial fan spread smoothly from stacked -> full arc
        const startTime = performance.now();
        const duration = 740;
        const stepSpread = (now) => {
          const t = Math.min(1, (now - startTime) / duration);
          // Smooth ease-out back with subtle natural card-fan settle
          const c1 = 1.25;
          const c3 = c1 + 1;
          const eased = 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
          setMobileSpreadProgress(Math.max(0, Math.min(1.06, eased)));

          if (t < 1) {
            mobileSpreadAnimRef.current = window.requestAnimationFrame(stepSpread);
          } else {
            mobileSpreadAnimRef.current = null;
            setMobileSpreadProgress(1);
          }
        };
        mobileSpreadAnimRef.current = window.requestAnimationFrame(stepSpread);

        finishTimer = window.setTimeout(() => {
          setSpreadPhase('done');
        }, 1020);
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(finishTimer);
      stopMobileSpreadAnimation();
    };
    // Run once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const animateDialTo = useCallback(
    (targetUnwrapped) => {
      stopSnapAnimation();
      const from = dialOffsetRef.current;
      const distance = targetUnwrapped - from;
      if (Math.abs(distance) < 0.002) {
        const clean = normalizeOffset(Math.round(targetUnwrapped));
        dialOffsetRef.current = clean;
        lastDetentRef.current = Math.round(clean);
        setDialOffset(clean);
        return;
      }

      const startTime = performance.now();
      const step = (now) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / DIAL_SNAP_DURATION_MS);
        // Smooth cubic ease-out detent settle
        const eased = 1 - Math.pow(1 - t, 3);
        const current = from + distance * eased;
        const speedNorm = Math.min(1, Math.abs(distance) * (1 - t) * 0.65);
        dialOffsetRef.current = current;
        checkDetentClick(current, speedNorm);
        setDialOffset(current);

        if (t < 1) {
          snapAnimRef.current = window.requestAnimationFrame(step);
        } else {
          snapAnimRef.current = null;
          const settled = normalizeOffset(Math.round(targetUnwrapped));
          dialOffsetRef.current = settled;
          lastDetentRef.current = Math.round(settled);
          setDialOffset(settled);
        }
      };

      snapAnimRef.current = window.requestAnimationFrame(step);
    },
    [checkDetentClick, stopSnapAnimation]
  );

  const handlePointerDown = (e) => {
    if (!isMobileDial) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    unlockDialAudio();
    justDraggedRef.current = false;
    stopSnapAnimation();
    stopMobileSpreadAnimation();
    setMobileSpreadProgress(1);
    setSpreadPhase('done');
    lastDetentRef.current = Math.round(dialOffsetRef.current);

    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocityPxPerMs: 0,
      startOffset: dialOffsetRef.current,
      locked: false,
      movedPx: 0,
    };
  };

  const handlePointerMove = (e) => {
    const drag = dragRef.current;
    if (!isMobileDial || !drag || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    const now = performance.now();
    const dt = Math.max(1, now - drag.lastTime);

    drag.movedPx = Math.max(drag.movedPx, Math.abs(dx));

    if (!drag.locked) {
      // Allow vertical page scroll when vertical intent dominates
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) {
        dragRef.current = null;
        return;
      }
      if (Math.abs(dx) > 6) {
        drag.locked = true;
        setIsDragging(true);
        try {
          e.currentTarget.setPointerCapture?.(e.pointerId);
        } catch {
          // Ignore pointer capture errors
        }
      } else {
        return;
      }
    }

    const stepDeltaX = e.clientX - drag.lastX;
    drag.velocityPxPerMs = stepDeltaX / dt;
    drag.lastX = e.clientX;
    drag.lastTime = now;

    const nextOffset = drag.startOffset - dx / DRAG_PX_PER_STEP;
    const speedNorm = Math.min(1, Math.abs(drag.velocityPxPerMs) * 1.1);
    dialOffsetRef.current = nextOffset;
    checkDetentClick(nextOffset, speedNorm);
    setDialOffset(nextOffset);
  };

  const handlePointerEnd = (e) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const wasLocked = drag.locked;
    const velocity = drag.velocityPxPerMs;
    dragRef.current = null;
    setIsDragging(false);

    try {
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors
    }

    if (!wasLocked) return;

    justDraggedRef.current = true;
    window.requestAnimationFrame(() => {
      justDraggedRef.current = false;
    });

    // Project momentum across dial notches and snap to the nearest click detent
    const momentumSteps = Math.max(-2.2, Math.min(2.2, (velocity * 140) / DRAG_PX_PER_STEP));
    const targetDetent = Math.round(dialOffsetRef.current - momentumSteps);
    animateDialTo(targetDetent);
  };

  const handleCardTap = (rel) => {
    if (!isMobileDial || isDragging || justDraggedRef.current) return;
    if (Math.abs(rel) < 0.1) return;
    unlockDialAudio();
    lastDetentRef.current = Math.round(dialOffsetRef.current);
    animateDialTo(dialOffsetRef.current + rel);
  };

  return (
    <div
      className={`playing-card-deck-stage${isMobileDial ? ' is-dial' : ''}${isDragging ? ' is-dragging' : ''}${spreadPhase === 'stacked' ? ' is-pre-spread' : ''}${spreadPhase === 'spreading' ? ' is-spreading' : ''}`}
      aria-label="Custom Playing Card Deck Fan"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onDragStart={(e) => e.preventDefault()}
    >
      <div className="playing-card-deck-fan">
        {CARDS_7.map((card, i) => {
          const radialDistance = Math.abs(card.index);
          let cardStyle = {
            '--card-index': card.index,
            '--card-rot': `${card.rot}deg`,
            '--card-x': `${card.x}px`,
            '--card-y': `${card.y}px`,
            '--spread-delay': `${radialDistance * 58}ms`,
            '--stack-rot': `${card.index * 1.1}deg`,
            '--stack-y': `${radialDistance * 2}px`,
            zIndex: i + 1,
          };
          let rel = 0;

          if (isMobileDial) {
            rel = getWrappedDelta(i, dialOffset);
            const spread = mobileSpreadProgress;
            const angleDeg = rel * DIAL_STEP_DEG * spread;
            const angleRad = (angleDeg * Math.PI) / 180;
            const arcX = Math.sin(angleRad) * DIAL_RADIUS_PX;
            const arcY = (1 - Math.cos(angleRad)) * DIAL_RADIUS_PX + (1 - Math.min(1, spread)) * 18;
            const absRel = Math.abs(rel);
            const scale = (1 - Math.min(0.14, absRel * 0.032)) * (0.9 + 0.1 * Math.min(1, spread));
            const baseOpacity = Math.max(0, Math.min(1, (3.35 - absRel) / 0.75));
            const opacity = baseOpacity * Math.min(1, spread * 1.8);

            cardStyle = {
              transform: `translate3d(${arcX.toFixed(2)}px, ${arcY.toFixed(2)}px, 0) rotate(${angleDeg.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
              opacity: opacity.toFixed(3),
              zIndex: Math.round((4 - absRel) * 100),
              pointerEvents: absRel < 2.9 ? 'auto' : 'none',
            };
          }

          return (
            <div
              key={card.id}
              className={`playing-card card-pos-${card.index}`}
              style={cardStyle}
              onClick={() => handleCardTap(rel)}
            >
              {/* Top-Left Rank & Suit Pip */}
              <div className={`card-corner corner-tl color-${card.color}`}>
                <span className="card-rank">{card.rank}</span>
                <span className="card-suit">{card.suit}</span>
              </div>

              {/* Central Artwork Illustration */}
              <div className="card-artwork-frame">
                <img
                  src={card.img}
                  alt={card.title}
                  className="card-artwork-img"
                  loading="eager"
                  draggable={false}
                />
              </div>

              {/* Bottom-Right Inverted Rank & Suit Pip */}
              <div className={`card-corner corner-br color-${card.color}`}>
                <span className="card-rank">{card.rank}</span>
                <span className="card-suit">{card.suit}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
