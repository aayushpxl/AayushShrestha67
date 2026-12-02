import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import InterestCard from './InterestCard';
import './InterestsCarousel.css';

const AUTOPLAY_INTERVAL_MS = 5000;
const DRAG_LOCK_THRESHOLD_PX = 6;
const SWIPE_VELOCITY_THRESHOLD = 0.35;

export default function InterestsCarousel({ items }) {
  const totalSlides = items.length;

  // Infinite loop track: [lastClone, ...items, firstClone]
  const trackSlides = useMemo(() => {
    if (totalSlides <= 1) {
      return items.map((item, idx) => ({ item, logicalIndex: idx, isClone: false, key: item.id }));
    }
    return [
      { item: items[totalSlides - 1], logicalIndex: totalSlides - 1, isClone: true, key: `${items[totalSlides - 1].id}-clone-start` },
      ...items.map((item, idx) => ({ item, logicalIndex: idx, isClone: false, key: item.id })),
      { item: items[0], logicalIndex: 0, isClone: true, key: `${items[0].id}-clone-end` },
    ];
  }, [items, totalSlides]);

  const [trackIndex, setTrackIndex] = useState(totalSlides > 1 ? 1 : 0);
  const [isTransitionEnabled, setIsTransitionEnabled] = useState(true);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const dragStateRef = useRef(null);

  const activeIndex =
    totalSlides <= 1 ? 0 : (((trackIndex - 1) % totalSlides) + totalSlides) % totalSlides;

  const isPaused = isHovered || isDragging || isFocused;

  const normalizeCloneIfNeeded = useCallback(() => {
    if (totalSlides <= 1) return trackIndex;
    if (trackIndex === 0) {
      setIsTransitionEnabled(false);
      setTrackIndex(totalSlides);
      return totalSlides;
    }
    if (trackIndex === totalSlides + 1) {
      setIsTransitionEnabled(false);
      setTrackIndex(1);
      return 1;
    }
    return trackIndex;
  }, [totalSlides, trackIndex]);

  const goToSlide = useCallback(
    (logicalIdx) => {
      if (totalSlides <= 1) return;
      const bounded = ((logicalIdx % totalSlides) + totalSlides) % totalSlides;
      setIsTransitionEnabled(true);
      setTrackIndex(bounded + 1);
    },
    [totalSlides]
  );

  const goPrev = useCallback(() => {
    if (totalSlides <= 1) return;
    setIsTransitionEnabled(true);
    setTrackIndex((prev) => (prev <= 0 ? 0 : prev - 1));
  }, [totalSlides]);

  const goNext = useCallback(() => {
    if (totalSlides <= 1) return;
    setIsTransitionEnabled(true);
    setTrackIndex((prev) => (prev >= totalSlides + 1 ? totalSlides + 1 : prev + 1));
  }, [totalSlides]);

  const handleTransitionEnd = (e) => {
    if (e.target !== trackRef.current || e.propertyName !== 'transform' || totalSlides <= 1) {
      return;
    }
    if (trackIndex === totalSlides + 1) {
      setIsTransitionEnabled(false);
      setTrackIndex(1);
    } else if (trackIndex === 0) {
      setIsTransitionEnabled(false);
      setTrackIndex(totalSlides);
    }
  };

  useEffect(() => {
    if (totalSlides <= 1) return undefined;
    if (trackIndex !== 0 && trackIndex !== totalSlides + 1) return undefined;

    const fallbackTimer = window.setTimeout(() => {
      setIsTransitionEnabled(false);
      setTrackIndex((prev) => {
        if (prev === 0) return totalSlides;
        if (prev === totalSlides + 1) return 1;
        return prev;
      });
    }, 520);

    return () => window.clearTimeout(fallbackTimer);
  }, [totalSlides, trackIndex]);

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
    if (isPaused || totalSlides <= 1) return undefined;
    const interval = window.setInterval(() => {
      setIsTransitionEnabled(true);
      setTrackIndex((prev) => (prev >= totalSlides + 1 ? 1 : prev + 1));
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(interval);
  }, [isPaused, totalSlides, trackIndex]);

  const handlePointerDown = (e) => {
    if (totalSlides <= 1) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    normalizeCloneIfNeeded();

    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startTime: performance.now(),
      locked: false,
      viewportWidth: viewportRef.current?.offsetWidth || 640,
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

    setIsDragging(false);
    setDragOffsetPx(0);
    setIsTransitionEnabled(true);

    const velocity = dx / dt;
    const distanceThreshold = Math.min(90, viewportWidth * 0.16);

    if (Math.abs(dx) > distanceThreshold || Math.abs(velocity) > SWIPE_VELOCITY_THRESHOLD) {
      if (dx < 0) {
        setTrackIndex((prev) => Math.min(totalSlides + 1, prev + 1));
      } else {
        setTrackIndex((prev) => Math.max(0, prev - 1));
      }
    }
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
            transform: `translate3d(calc(${-trackIndex * 100}% + ${dragOffsetPx}px), 0, 0)`,
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {trackSlides.map((slide) => (
            <div key={slide.key} className="interests-carousel-slide">
              <InterestCard
                item={slide.item}
                index={slide.logicalIndex}
                isClone={slide.isClone}
              />
            </div>
          ))}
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

