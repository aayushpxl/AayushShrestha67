import React from 'react';

export default function InterestCard({ item, index, isClone = false }) {
  const formattedNumber = String(index + 1).padStart(2, '0');

  return (
    <article
      className="reelup-interest-card"
      aria-hidden={isClone || undefined}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* Left Image / Illustration Container (Matches original 240x280 slot) */}
      <div
        className={`reelup-interest-media${item.image ? ' has-image' : ''}`}
        data-illustration-slot={item.id}
        aria-label={`${item.title} illustration`}
      >
        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            className="reelup-interest-media-img"
            loading="lazy"
          />
        ) : (
          <div className="reelup-interest-media-inner">
            <span className="reelup-interest-media-num">{formattedNumber}</span>
            <span className="reelup-interest-media-label">Illustration</span>
          </div>
        )}
      </div>

      {/* Middle Main Content Area */}
      <div className="reelup-interest-main">
        <div className="reelup-interest-header">
          <span className="reelup-interest-number">{formattedNumber} —</span>
          <h3 className="reelup-interest-title">{item.title}</h3>
        </div>

        <p className="reelup-interest-desc">{item.description}</p>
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

