import React from 'react';

export default function InterestCard({
  item,
  index,
  total = 6,
  isActive = false,
  isClone = false,
  onSelect,
}) {
  const formattedNumber = String(index + 1).padStart(2, '0');
  const formattedTotal = String(total).padStart(2, '0');

  return (
    <article
      className={`reelup-interest-card${isActive ? ' is-active' : ' is-peek'}`}
      aria-hidden={isClone || undefined}
      onDragStart={(e) => e.preventDefault()}
      onClick={!isActive && onSelect ? onSelect : undefined}
    >
      {/* Crisp Top Photo Frame */}
      <div
        className="reelup-interest-media"
        data-illustration-slot={item.id}
        aria-label={`${item.title} photo`}
      >
        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            className="reelup-interest-media-img"
            loading="lazy"
            draggable={false}
          />
        ) : (
          <div className="reelup-interest-media-inner">
            <span className="reelup-interest-media-num">{formattedNumber}</span>
          </div>
        )}

        <span className="reelup-interest-index-pill" aria-hidden="true">
          {formattedNumber} / {formattedTotal}
        </span>
      </div>

      {/* Clean Compact Editorial Body */}
      <div className="reelup-interest-body">
        <h3 className="reelup-interest-title">{item.title}</h3>
        <p className="reelup-interest-desc">{item.description}</p>

        <div className="reelup-interest-tags">
          {item.highlights.map((highlight) => (
            <span key={highlight} className="reelup-interest-tag">
              {highlight}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
