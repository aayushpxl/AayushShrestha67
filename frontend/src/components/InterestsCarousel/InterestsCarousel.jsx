import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import InterestCard from './InterestCard';
import './InterestsCarousel.css';

const AUTOPLAY_INTERVAL_MS = 5000;
const DRAG_LOCK_THRESHOLD_PX = 6;
const SWIPE_VELOCITY_THRESHOLD = 0.35;
const CLONE_COUNT = 2;

export default function InterestsCarousel({ items }) {
  const totalSlides = items.length;
  const useClones = totalSlides > 1;
  const cloneOffset = useClones ? CLONE_COUNT : 0;

  // Infinite loop track with 2 clones on each side so side peeks never show gaps
  const trackSlides = useMemo(() => {
    if (!useClones) {
      return items.map((item, idx) => ({ item, logicalIndex: idx, isClone: false, key: item.id }));
    }

    const headClones = [];
    for (let i = CLONE_COUNT; i >= 1; i -= 1) {
      const logicalIdx = ((totalSlides - i) % totalSlides + totalSlides) % totalSlides;
      headClones.push({
        item: items[logicalIdx],
        logicalIndex: logicalIdx,
        isClone: true,
        key: `${items[logicalIdx].id}-clone-head-${i}`,
      });
    }

    const tailClones = [];
    for (let i = 0; i < CLONE_COUNT; i += 1) {
      const logicalIdx = i % totalSlides;
      tailClones.push({
        item: items[logicalIdx],
        logicalIndex: logicalIdx,
        isClone: true,
        key: `${items[logicalIdx].id}-clone-tail-${i}`,
      });
    }

    return [
      ...headClones,
      ...items.map((item, idx) => ({ item, logicalIndex: idx, isClone: false, key: item.id })),
      ...tailClones,
    ];
  }, [items, totalSlides, useClones]);

  const [trackIndex, setTrackIndex] = useState(cloneOffset);
  const [isTransitionEnabled, setIsTransitionEnabled] = useState(true);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const dragStateRef = useRef(null);
  const justDraggedRef = useRef(false);

  const activeIndex = !useClones
    ? 0
    : (((trackIndex - cloneOffset) % totalSlides) + totalSlides) % totalSlides;

  const isPaused = isHovered || isDragging || isFocused;

  const normalizeCloneIfNeeded = useCallback(() => {
    if (!useClones) return trackIndex;
    if (trackIndex < cloneOffset) {
      const next = trackIndex + totalSlides;
      setIsTransitionEnabled(false);
      setTrackIndex(next);
      return next;
    }
    if (trackIndex >= cloneOffset + totalSlides) {
      const next = trackIndex - totalSlides;
      setIsTransitionEnabled(false);
      setTrackIndex(next);
      return next;
    }
    return trackIndex;
  }, [cloneOffset, totalSlides, trackIndex, useClones]);

  const goToSlide = useCallback(
    (logicalIdx) => {
      if (!useClones) return;
      const bounded = ((logicalIdx % totalSlides) + totalSlides) % totalSlides;
      setIsTransitionEnabled(true);
      setTrackIndex(bounded + cloneOffset);
    },
    [cloneOffset, totalSlides, useClones]
  );

  const goPrev = useCallback(() => {
    if (!useClones) return;
    setIsTransitionEnabled(true);
    setTrackIndex((prev) => Math.max(cloneOffset - 1, prev - 1));
  }, [cloneOffset, useClones]);

  const goNext = useCallback(() => {
    if (!useClones) return;
    setIsTransitionEnabled(true);
    setTrackIndex((prev) => Math.min(cloneOffset + totalSlides, prev + 1));
  }, [cloneOffset, totalSlides, useClones]);

  const handleTransitionEnd = (e) => {
    if (e.target !== trackRef.current || e.propertyName !== 'transform' || !useClones) {
      return;
    }
    if (trackIndex >= cloneOffset + totalSlides) {
      setIsTransitionEnabled(false);
      setTrackIndex((prev) => prev - totalSlides);
    } else if (trackIndex < cloneOffset) {
      setIsTransitionEnabled(false);
      setTrackIndex((prev) => prev + totalSlides);
    }
  };

  useEffect(() => {
    if (!useClones) return undefined;
    if (trackIndex >= cloneOffset && trackIndex < cloneOffset + totalSlides) return undefined;

    const fallbackTimer = window.setTimeout(() => {
      setIsTransitionEnabled(false);
      setTrackIndex((prev) => {
        if (prev < cloneOffset) return prev + totalSlides;
        if (prev >= cloneOffset + totalSlides) return prev - totalSlides;
        return prev;
      });
    }, 520);

    return () => window.clearTimeout(fallbackTimer);
  }, [cloneOffset, totalSlides, trackIndex, useClones]);

  useEffect(() => {
    if (isTransitionEnabled || isDragging) return undefined;
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setIsTransitionEnabled(true);
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [isTransitionEnabled, isDragging]);

  useEffect(() => {
    if (isPaused || !useClones) return undefined;
    const interval = window.setInterval(() => {
      setIsTransitionEnabled(true);
      setTrackIndex((prev) =>
        prev >= cloneOffset + totalSlides ? cloneOffset : prev + 1
      );
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(interval);
  }, [cloneOffset, isPaused, totalSlides, trackIndex, useClones]);

  const handlePointerDown = (e) => {
    if (!useClones) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    justDraggedRef.current = false;
    normalizeCloneIfNeeded();

    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startTime: performance.now(),
      locked: false,
      viewportWidth: viewportRef.current?.offsetWidth || 420,
    };
  };

  const handlePointerMove = (e) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (!drag.locked) {
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) {
        dragStateRef.current = null;
        return;
      }
      if (Math.abs(dx) > DRAG_LOCK_THRESHOLD_PX) {
        drag.locked = true;
        try {
          e.currentTarget.setPointerCapture?.(e.pointerId);
        } catch {
          // Ignore pointer capture errors
        }
        setIsDragging(true);
        setIsTransitionEnabled(false);
        setDragOffsetPx(dx);
      }
      return;
    }

    setDragOffsetPx(dx);
  };

  const finishDrag = (e) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    const dt = Math.max(1, performance.now() - drag.startTime);
    const wasLocked = drag.locked;
    const viewportWidth = drag.viewportWidth;

    dragStateRef.current = null;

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

    setIsDragging(false);
    setDragOffsetPx(0);
    setIsTransitionEnabled(true);

    const velocity = dx / dt;
    const distanceThreshold = Math.min(72, viewportWidth * 0.14);

    if (Math.abs(dx) > distanceThreshold || Math.abs(velocity) > SWIPE_VELOCITY_THRESHOLD) {
      if (dx < 0) {
        setTrackIndex((prev) => Math.min(cloneOffset + totalSlides, prev + 1));
      } else {
        setTrackIndex((prev) => Math.max(cloneOffset - 1, prev - 1));
      }
    }
  };

  const handlePeekSelect = (slideTrackIdx) => {
    if (justDraggedRef.current || isDragging || !useClones) return;
    if (slideTrackIdx === trackIndex) return;
    setIsTransitionEnabled(true);
    setTrackIndex(slideTrackIdx);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  const handleBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsFocused(false);
    }
  };

  return (
    <div
      className="interests-carousel-root"
      role="region"
      aria-roledescription="carousel"
      aria-label="Personal interests"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={viewportRef}
        className={`interests-carousel-viewport${isDragging ? ' is-dragging' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
      >
        <div
          ref={trackRef}
          className={`interests-carousel-track${isTransitionEnabled ? ' is-animated' : ''}`}
          style={{
            transform: `translate3d(calc(${-trackIndex} * (var(--interest-card-w) + var(--interest-card-gap)) + ${dragOffsetPx}px), 0, 0)`,
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {trackSlides.map((slide, slideTrackIdx) => {
            const isActive = slideTrackIdx === trackIndex;
            return (
              <div key={slide.key} className="interests-carousel-slide">
                <InterestCard
                  item={slide.item}
                  index={slide.logicalIndex}
                  total={totalSlides}
                  isActive={isActive}
                  isClone={slide.isClone}
                  onSelect={() => handlePeekSelect(slideTrackIdx)}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Pagination Dots & Subtle Arrows Placed Outside the Card Frame */}
      {totalSlides > 1 && (
        <div className="reelup-interest-controls">
          <button
            type="button"
            className="reelup-interest-arrow"
            onClick={goPrev}
            aria-label="Previous interest"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="reelup-carousel-dots" role="tablist" aria-label="Choose an interest">
            {items.map((dotItem, dotIdx) => {
              const isActive = dotIdx === activeIndex;
              return (
                <button
                  key={dotItem.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show ${dotItem.title} (${dotIdx + 1} of ${totalSlides})`}
                  className={`reelup-dot${isActive ? ' active' : ''}`}
                  onClick={() => goToSlide(dotIdx)}
                />
              );
            })}
          </div>

          <button
            type="button"
            className="reelup-interest-arrow"
            onClick={goNext}
            aria-label="Next interest"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
