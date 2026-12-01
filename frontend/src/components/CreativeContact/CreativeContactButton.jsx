import React from 'react';
import './CreativeContactButton.css';

export default function CreativeContactButton({
  href = '#contact',
  as = 'a',
  type = 'button',
  disabled = false,
  label = "Let's Talk",
  hoverLabel = 'Say Hello',
  onClick,
  variant = 'dark',
  size = 'md',
  showStatusDot = true,
  className = '',
  target,
  rel,
}) {
  const classes = `creative-contact-btn creative-contact-btn--${variant} creative-contact-btn--${size} ${className}`.trim();

  const innerContent = (
    <>
      {showStatusDot && (
        <span className="ccb-status" aria-hidden="true">
          <span className="ccb-status-ping" />
          <span className="ccb-status-dot" />
        </span>
      )}

      <span className="ccb-text-window">
        <span className="ccb-text ccb-text-primary">{label}</span>
        <span className="ccb-text ccb-text-secondary" aria-hidden="true">
          {hoverLabel}
        </span>
      </span>

      <span className="ccb-icon-pill" aria-hidden="true">
        <svg
          className="ccb-arrow ccb-arrow-front"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="7" y1="17" x2="17" y2="7" />
          <polyline points="7 7 17 7 17 17" />
        </svg>
        <svg
          className="ccb-arrow ccb-arrow-back"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="7" y1="17" x2="17" y2="7" />
          <polyline points="7 7 17 7 17 17" />
        </svg>
      </span>
    </>
  );

  if (as === 'button') {
    return (
      <button
        type={type}
        disabled={disabled}
        onClick={onClick}
        className={classes}
      >
        {innerContent}
      </button>
    );
  }

  return (
    <a
      href={href}
      target={target}
      rel={rel}
      onClick={onClick}
      className={classes}
    >
      {innerContent}
    </a>
  );
}

