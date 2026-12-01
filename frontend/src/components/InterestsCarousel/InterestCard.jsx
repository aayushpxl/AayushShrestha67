import React from 'react';

export default function InterestCard({
  item,
  index,
  total,
  items,
  activeIndex,
  onSelectSlide,
  onPrev,
  onNext,
  isClone = false,
}) {
  const formattedNumber = String(index + 1).padStart(2, '0');
  const stopDragPropagation = (e) => {
    e.stopPropagation();
  };

  return (
    <article
      className="reelup-interest-card"
      aria-hidden={isClone || undefined}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* Left Image / Illustration Placeholder Container (Matches original 240x280 slot) */}
      <div
        className="reelup-interest-media"
        data-illustration-slot={item.id}
        aria-label={`${item.title} illustration placeholder`}
      >
        <div className="reelup-interest-media-inner">
          <span className="reelup-interest-media-num">{formattedNumber}</span>
          <span className="reelup-interest-media-label">Illustration</span>
        </div>
      </div>

      {/* Middle Main Content Area + Integrated Pagination Dots */}
      <div className="reelup-interest-main">
        <div className="reelup-interest-header">
          <span className="reelup-interest-number">{formattedNumber} —</span>
          <h3 className="reelup-interest-title">{item.title}</h3>
        </div>

        <p className="reelup-interest-desc">{item.description}</p>

        {/* Pagination Dots & Subtle Inline Arrows (Same position below main content) */}
        {total > 1 && (
          <div
            className="reelup-interest-controls"
            onPointerDown={stopDragPropagation}
          >
            <button
              type="button"
              className="reelup-interest-arrow"
              onClick={onPrev}
              aria-label="Previous interest"
              tabIndex={isClone ? -1 : 0}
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
                    aria-label={`Show ${dotItem.title} (${dotIdx + 1} of ${total})`}
                    className={`reelup-dot${isActive ? ' active' : ''}`}
                    onClick={() => onSelectSlide(dotIdx)}
                    tabIndex={isClone ? -1 : 0}
                  />
                );
              })}
            </div>

            <button
              type="button"
              className="reelup-interest-arrow"
              onClick={onNext}
              aria-label="Next interest"
              tabIndex={isClone ? -1 : 0}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Right Softly Coloured Information Panel (Exact #ede9fe panel + dividers) */}
      <div className="reelup-interest-panel">
        {item.highlights.map((highlight) => (
          <div key={highlight} className="reelup-interest-panel-item">
            <div className="reelup-interest-panel-text">{highlight}</div>
          </div>
        ))}
      </div>
    </article>
  );
}

